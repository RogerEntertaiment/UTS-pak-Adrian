const menu = [
  {id:1,name:'Cheese Burger',price:35000,category:'burger',image:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200'},
  {id:2,name:'Double Burger',price:45000,category:'burger',image:'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200'},
  {id:3,name:'Chicken Burger',price:32000,category:'burger',image:'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?q=80&w=1200'},
  {id:4,name:'French Fries',price:18000,category:'snack',image:'https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=1200'},
  {id:5,name:'Onion Rings',price:20000,category:'snack',image:'https://images.unsplash.com/photo-1639024471283-03518883512d?q=80&w=1200'},
  {id:6,name:'Chicken Nugget',price:25000,category:'snack',image:'https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1200'},
  {id:7,name:'Cola',price:12000,category:'drink',image:'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1200'},
  {id:8,name:'Milkshake',price:22000,category:'drink',image:'https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=1200'},
  {id:9,name:'Orange Juice',price:18000,category:'drink',image:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=1200'},
  {id:10,name:'Ice Tea',price:10000,category:'drink',image:'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?q=80&w=1200'}
];

const menuContainer = document.getElementById('menuContainer');
const cartBody = document.getElementById('cartBody');

let cart = [];

function displayMenu(items){
  menuContainer.innerHTML='';

  items.forEach(item=>{
    menuContainer.innerHTML += `
      <div class="menu-card">
        <img src="${item.image}" alt="${item.name}">
        <div class="menu-info">
          <h3>${item.name}</h3>
          <p>Rp ${item.price.toLocaleString()}</p>
          <button onclick="addToCart(${item.id})">Tambah</button>
        </div>
      </div>
    `;
  });
}

function filterMenu(category){
  if(category==='all'){
    displayMenu(menu);
  }else{
    displayMenu(menu.filter(item=>item.category===category));
  }
}

function addToCart(id){
  const item = menu.find(item=>item.id===id);
  const exist = cart.find(item=>item.id===id);

  if(exist){
    exist.qty++;
  }else{
    cart.push({...item,qty:1});
  }

  updateCart();
}

function updateCart(){
  cartBody.innerHTML='';

  let subtotal = 0;

  cart.forEach(item=>{
    const total = item.price * item.qty;
    subtotal += total;

    cartBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>Rp ${item.price.toLocaleString()}</td>
        <td>
          <button onclick="decreaseQty(${item.id})">-</button>
          ${item.qty}
          <button onclick="increaseQty(${item.id})">+</button>
        </td>
        <td>Rp ${total.toLocaleString()}</td>
        <td><button onclick="removeItem(${item.id})">Hapus</button></td>
      </tr>
    `;
  });

  const service = 5000;
  const serviceType = document.getElementById('serviceType').value;
  const shipping = serviceType === 'delivery' ? 10000 : 0;
  const grandTotal = subtotal + service + shipping;

  document.getElementById('subtotal').innerText = subtotal.toLocaleString();
  document.getElementById('service').innerText = service.toLocaleString();
  document.getElementById('shipping').innerText = shipping.toLocaleString();
  document.getElementById('total').innerText = grandTotal.toLocaleString();
}

function increaseQty(id){
  const item = cart.find(item=>item.id===id);
  item.qty++;
  updateCart();
}

function decreaseQty(id){
  const item = cart.find(item=>item.id===id);

  if(item.qty > 1){
    item.qty--;
  }

  updateCart();
}

function removeItem(id){
  cart = cart.filter(item=>item.id!==id);
  updateCart();
}

function scrollToMenu(){
  document.getElementById('menu').scrollIntoView({behavior:'smooth'});
}

document.getElementById('serviceType').addEventListener('change', updateCart);

document.getElementById('checkoutForm').addEventListener('submit', function(e){

  e.preventDefault();

  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;

  if(name === '' || phone === ''){
    alert('Nama dan nomor telepon wajib diisi!');
    return;
  }

  if(phone.length < 10){
    alert('Nomor telepon tidak valid!');
    return;
  }

  if(cart.length === 0){
    alert('Keranjang kosong!');
    return;
  }

  const total = document.getElementById('total').innerText;

  document.getElementById('receiptContent').innerHTML = `
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Telepon:</strong> ${phone}</p>
    <h3>Total Bayar: Rp ${total}</h3>
    <p>Pesanan berhasil dibuat!</p>
  `;

  document.getElementById('receipt').classList.remove('hidden');

  document.getElementById('reviewSection').classList.remove('hidden');


  cart = [];
  updateCart();

  this.reset();
});

displayMenu(menu);

function closeReceipt(){
  document.getElementById('receipt').classList.add('hidden');
}

document.getElementById('reviewForm').addEventListener('submit', function(e){

  e.preventDefault();

  const name = document.getElementById('reviewName').value;
  const rating = document.getElementById('ratingValue').value;
  const comment = document.getElementById('reviewComment').value;

  if(name === '' || comment === ''){
    alert('Isi nama dan komentar!');
    return;
  }

  const reviewCard = `
    <div class="review-card">
      <h3>${name}</h3>
      <p>Rating: ${'⭐'.repeat(rating)}</p>
      <p>${comment}</p>
    </div>
  `;

  document.getElementById('reviewList').innerHTML += reviewCard;

  this.reset();

});