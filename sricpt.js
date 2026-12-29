
/* =========================================
   BITE HUB - VIIT
   EASY SETTINGS
========================================= */

// CHANGE THIS TO YOUR REAL UPI ID
const UPI_ID = "yourname@upi";

const PAYEE_NAME = "Bite Hub VIIT";

// =========================================
// CANTEEN MENU AND PRICES
// Edit item names and prices here.
// =========================================

const menus = {
  stationery: {
    title: "Stationery and Xerox",
    items: [
      {id:1,name:"Reference Book",price:180,emoji:"📚",image:"images/book.jpg"},
      {id:2,name:"Notebook",price:50,emoji:"📓",image:"images/notebook.jpg"},
      {id:3,name:"Blue Pen",price:10,emoji:"🖊️",image:"images/pen.jpg"},
      {id:4,name:"Pencil",price:5,emoji:"✏️",image:"images/pencil.jpg"},
      {id:5,name:"Xerox - Per Page",price:2,emoji:"📄",image:"images/xerox.jpg"},
      {id:6,name:"Printout - Per Page",price:5,emoji:"🖨️",image:"images/printout.jpg"},
      {id:7,name:"Biscuits",price:10,emoji:"🍪",image:"images/biscuits.jpg"},
      {id:8,name:"Small Snacks",price:20,emoji:"🥨",image:"images/snack.jpg"}
    ]
  },

  meals: {
    title: "Meals and Shakes",
    items: [
      {id:9,name:"Veg Meals",price:100,emoji:"🍱",image:"images/meals.jpg"},
      {id:10,name:"Chicken Fried Rice",price:100,emoji:"🍚",image:"images/chicken-fried-rice.jpg"},
      {id:11,name:"Noodles",price:100,emoji:"🍜",image:"images/noodles.jpg"},
      {id:12,name:"Chocolate Milkshake",price:70,emoji:"🥤",image:"images/chocolate-shake.jpg"},
      {id:13,name:"Vanilla Milkshake",price:60,emoji:"🥛",image:"images/vanilla-shake.jpg"},
      {id:14,name:"Mango Milkshake",price:70,emoji:"🥭",image:"images/mango-shake.jpg"},
      {id:15,name:"Strawberry Milkshake",price:70,emoji:"🍓",image:"images/strawberry-shake.jpg"}
    ]
  },

  biryani: {
    title: "Biryani Point",
    items: [
      {id:16,name:"Chicken Biryani",price:210,emoji:"🍛",image:"images/chicken-biryani.jpg"},
      {id:17,name:"Boneless Biryani",price:170,emoji:"🍗",image:"images/boneless-biryani.jpg"},
      {id:18,name:"Wing Biryani",price:200,emoji:"🍗",image:"images/wing-biryani.jpg"},
      {id:19,name:"Chicken Dum Biryani",price:190,emoji:"🍲",image:"images/dum-biryani.jpg"},
      {id:20,name:"Egg Biryani",price:130,emoji:"🥚",image:"images/egg-biryani.jpg"},
      {id:21,name:"Veg Biryani",price:120,emoji:"🥘",image:"images/veg-biryani.jpg"}
    ]
  }
};

// =========================================
// GLOBAL VARIABLES
// =========================================

let student = {};
let cart = [];
let currentCanteen = "";

// =========================================
// STUDENT LOGIN
// =========================================

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const pin = document.getElementById("pin").value.trim();
  const phone = document.getElementById("phone").value.trim();

  const error = document.getElementById("loginError");

  if(name.length < 2) {
    error.textContent = "Enter a valid name.";
    return;
  }

  if(!/^[0-9]{4,12}$/.test(pin)) {
    error.textContent = "PIN must contain 4 to 12 digits.";
    return;
  }

  if(!/^[6-9][0-9]{9}$/.test(phone)) {
    error.textContent = "Enter a valid 10-digit Indian phone number.";
    return;
  }

  student = {name,pin,phone};

  document.getElementById("welcome").textContent =
    "Hello, " + name.split(" ")[0] + " 👋";

  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("mainPage").classList.remove("hidden");

});

// =========================================
// OPEN CANTEEN
// =========================================

function openCanteen(canteenName) {

  currentCanteen = canteenName;

  const canteen = menus[canteenName];

  document.getElementById("menuTitle").textContent =
    canteen.title;

  document.getElementById("menuSection").classList.remove("hidden");

  const grid = document.getElementById("menuGrid");

  grid.innerHTML = "";

  canteen.items.forEach(item => {

    const card = document.createElement("div");

    card.className = "food-card";

    const photo = document.createElement("div");
    photo.className = "food-image";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.onerror = function() {
      this.remove();
      const fallback = document.createElement("span");
      fallback.textContent = item.emoji;
      photo.appendChild(fallback);
    };

    photo.appendChild(img);

    const info = document.createElement("div");
    info.className = "food-info";

    const title = document.createElement("h3");
    title.textContent = item.name;

    const price = document.createElement("strong");
    price.textContent = "₹" + item.price;

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.textContent = "+ Add to Cart";

    addButton.addEventListener("click", () => {
      addToCart(item.id);
    });

    info.append(title,price,addButton);
    card.append(photo,info);

    grid.appendChild(card);

  });

  document.getElementById("menuSection")
    .scrollIntoView({behavior:"smooth"});

}

// =========================================
// BACK TO CANTEENS
// =========================================

function backToCanteens() {

  document.getElementById("menuSection").classList.add("hidden");

  document.getElementById("canteens")
    .scrollIntoView({behavior:"smooth"});

}

// =========================================
// FIND PRODUCT
// =========================================

function findItem(id) {

  for(const canteen of Object.values(menus)) {

    const item = canteen.items.find(product => product.id === id);

    if(item) return item;

  }

  return null;

}

// =========================================
// ADD TO CART
// =========================================

function addToCart(id) {

  const existing = cart.find(item => item.id === id);

  if(existing) {

    existing.quantity++;

  } else {

    cart.push({
      id:id,
      quantity:1
    });

  }

  renderCart();

}

// =========================================
// CHANGE QUANTITY
// =========================================

function changeQuantity(id,amount) {

  const item = cart.find(product => product.id === id);

  if(!item) return;

  item.quantity += amount;

  if(item.quantity <= 0) {

    cart = cart.filter(product => product.id !== id);

  }

  renderCart();

}

// =========================================
// REMOVE ITEM
// =========================================

function removeItem(id) {

  cart = cart.filter(item => item.id !== id);

  renderCart();

}

// =========================================
// CART TOTAL
// =========================================

function getTotal() {

  return cart.reduce((total,entry) => {

    const item = findItem(entry.id);

    return total + item.price * entry.quantity;

  },0);

}

// =========================================
// DISPLAY CART
// =========================================

function renderCart() {

  const cartItems = document.getElementById("cartItems");

  const count = cart.reduce(
    (total,item) => total + item.quantity,0
  );

  document.getElementById("cartCount").textContent = count;

  document.getElementById("subtotal").textContent =
    "₹" + getTotal();

  document.getElementById("total").textContent =
    "₹" + getTotal();

  document.getElementById("checkout").disabled =
    cart.length === 0;

  if(cart.length === 0) {

    cartItems.innerHTML =
      '<p class="empty">Your cart is empty. Explore a canteen to add items!</p>';

    return;

  }

  cartItems.innerHTML = "";

  cart.forEach(entry => {

    const item = findItem(entry.id);

    const row = document.createElement("div");

    row.className = "cart-row";

    const name = document.createElement("div");
    name.innerHTML = "<strong></strong><br><small></small>";
    name.querySelector("strong").textContent = item.name;
    name.querySelector("small").textContent =
      "₹" + item.price + " each";

    const quantity = document.createElement("div");
    quantity.className = "quantity";

    const minus = document.createElement("button");
    minus.textContent = "−";
    minus.onclick = () => changeQuantity(item.id,-1);

    const number = document.createElement("span");
    number.textContent = entry.quantity;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.onclick = () => changeQuantity(item.id,1);

    quantity.append(minus,number,plus);

    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "✕";
    remove.onclick = () => removeItem(item.id);

    const subtotal = document.createElement("strong");
    subtotal.textContent = "₹" + item.price * entry.quantity;

    row.append(name,quantity,subtotal,remove);

    cartItems.appendChild(row);

  });

}

// =========================================
// SHOW CART
// =========================================

function showCart() {

  document.getElementById("cartSection")
    .scrollIntoView({behavior:"smooth"});

}

// =========================================
// CLEAR CART
// =========================================

function clearCart() {

  cart = [];

  renderCart();

}

// =========================================
// CHECKOUT AND UPI QR
// =========================================

function checkout() {

  if(cart.length === 0) return;

  if(UPI_ID === "yourname@upi") {

    alert("Please enter your actual UPI ID at the top of script.js");

    return;

  }

  const total = getTotal().toFixed(2);

  const upiLink =
    "upi://pay?pa=" + encodeURIComponent(UPI_ID) +
    "&pn=" + encodeURIComponent(PAYEE_NAME) +
    "&am=" + total +
    "&cu=INR" +
    "&tn=" + encodeURIComponent("Bite Hub VIIT Order");

  const qrURL =
    "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
    encodeURIComponent(upiLink);

  document.getElementById("qrImage").src = qrURL;

  document.getElementById("payAmount").textContent =
    "₹" + total;

  document.getElementById("upiText").textContent =
    UPI_ID;

  document.getElementById("paymentModal")
    .classList.remove("hidden");

}

// =========================================
// PAYMENT CONFIRMATION - DEMO ONLY
// =========================================

function confirmOrder() {

  if(cart.length === 0) return;

  const token =
    "VIIT-" + Math.floor(1000 + Math.random() * 9000);

  const total = getTotal();

  const details = document.getElementById("orderDetails");

  details.innerHTML = "";

  const studentInfo = document.createElement("p");
  studentInfo.textContent = "Student: " + student.name;

  const pinInfo = document.createElement("p");
  pinInfo.textContent = "College PIN: " + student.pin;

  const totalInfo = document.createElement("h3");
  totalInfo.textContent = "Total Paid: ₹" + total;

  details.append(studentInfo,pinInfo);

  cart.forEach(entry => {

    const item = findItem(entry.id);

    const line = document.createElement("p");

    line.textContent =
      item.name + " × " + entry.quantity +
      " = ₹" + item.price * entry.quantity;

    details.appendChild(line);

  });

  details.appendChild(totalInfo);

  document.getElementById("token").textContent = token;

  closeModal("paymentModal");

  document.getElementById("successModal")
    .classList.remove("hidden");

  cart = [];

  renderCart();

}

// =========================================
// MODAL CONTROLS
// =========================================

function closeModal(id) {

  document.getElementById(id).classList.add("hidden");

}

function finishOrder() {

  closeModal("successModal");

  document.getElementById("canteens")
    .scrollIntoView({behavior:"smooth"});

}

// INITIALIZE CART
renderCart();
