document.addEventListener("DOMContentLoaded", function() {
  // Ensure loading screen disappears after 2 sec
  setTimeout(() => {
    const loadingScreen = document.getElementById("loading");
    if (loadingScreen) loadingScreen.style.display = "none";
    document.getElementById("app").style.display = "block";
    loadProducts();
    loadCart();
  }, 2000);
});

// Admin credentials
const ADMIN_EMAIL = "bhatticorporation707@gmail.com";
const ADMIN_PASS = "bhatticorporation707ajlal";

// State
let isAdmin = false;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Modes
function showUserMode() {
  document.getElementById("adminLogin").style.display = "none";
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("cartPanel").style.display = "block";
  isAdmin = false;
  renderProducts();
  renderCart();
}

function showAdminLogin() {
  document.getElementById("adminLogin").style.display = "block";
  document.getElementById("cartPanel").style.display = "none";
}

// Admin login
function loginAdmin() {
  let email = document.getElementById("adminEmail").value;
  let pass = document.getElementById("adminPassword").value;

  if(email === ADMIN_EMAIL && pass === ADMIN_PASS) {
    alert("Admin Login Successful!");
    isAdmin = true;
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    renderProducts();
    loadAdminProducts();
  } else alert("Invalid Email or Password!");
}

// Products
function loadProducts() {
  let productList = document.getElementById("productList");
  productList.innerHTML = "";
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.forEach((p,index)=>{
    let div = document.createElement("div");
    div.className="product";
    div.innerHTML = `<img src="${p.image}" alt="${p.name}">
                     <p class="neon">${p.name}</p>
                     <button onclick="addToCart(${index})">🛒 Add to Cart</button>`;
    productList.appendChild(div);
  });
}

// Admin products with delete
function loadAdminProducts() {
  let adminList = document.getElementById("adminProductList");
  adminList.innerHTML = "";
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.forEach((p,index)=>{
    let div=document.createElement("div");
    div.className="product";
    div.innerHTML = `<img src="${p.image}" alt="${p.name}">
                     <p>${p.name}</p>
                     <button onclick="deleteProduct(${index})">❌ Delete</button>`;
    adminList.appendChild(div);
  });
}

// Add Product
function addProduct(){
  let name = document.getElementById("productName").value;
  let file = document.getElementById("productImage").files[0];
  if(!name || !file){ alert("Enter name and image!"); return; }

  let reader=new FileReader();
  reader.onload=function(e){
    let products = JSON.parse(localStorage.getItem("products")) || [];
    products.push({name:name,image:e.target.result});
    localStorage.setItem("products",JSON.stringify(products));
    loadProducts();
    loadAdminProducts();
  };
  reader.readAsDataURL(file);

  document.getElementById("productName").value="";
  document.getElementById("productImage").value="";
}

// Delete product
function deleteProduct(index){
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.splice(index,1);
  localStorage.setItem("products",JSON.stringify(products));
  loadProducts();
  loadAdminProducts();
}

// Search products
function searchProducts(){
  let input = document.getElementById("searchBar").value.toLowerCase();
  let products = document.querySelectorAll("#productList .product");
  products.forEach(p=>{
    let name = p.querySelector("p").innerText.toLowerCase();
    p.style.display = name.includes(input) ? "block" : "none";
  });
}

// Cart functions
function addToCart(index){
  let products = JSON.parse(localStorage.getItem("products")) || [];
  let selected = products[index];
  let exist = cart.find(c => c.name === selected.name);
  if(exist){
    exist.qty +=1;
  } else {
    cart.push({...selected, qty:1});
  }
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
  alert(`${selected.name} added to cart! 🛒`);
}

function renderCart(){
  let cartList = document.getElementById("cartList");
  let cartCount = document.getElementById("cartCount");
  cartList.innerHTML="";
  cartCount.innerText = cart.length;
  cart.forEach((item,index)=>{
    let div = document.createElement("div");
    div.className="cart-item";
    div.innerHTML = `<img src="${item.image}" alt="${item.name}">
                     <p>${item.name} x${item.qty}</p>
                     <button onclick="removeCartItem(${index})">❌ Remove</button>`;
    cartList.appendChild(div);
  });
}

function removeCartItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

function clearCart(){
  cart=[];
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

function loadCart(){
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  renderCart();
}
