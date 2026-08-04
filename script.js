const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}
// Task 1//

const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Helper function to update the total price in the DOM
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to handle adding a product to the cart list
function addProduct() {
  const name = productNameInput.value;
  const price = parseFloat(productPriceInput.value);

  // Create list item and store price in dataset
  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = price;

  // Create span element to display name and formatted price
  const itemDetails = document.createElement('span');
  itemDetails.textContent = `${name} - $${price.toFixed(2)}`;

  // Append details to list item, then list item to cart
  li.appendChild(itemDetails);
  cart.appendChild(li);

  // Update cumulative total and clear input fields
  updateTotalPrice(price);
  productNameInput.value = '';
  productPriceInput.value = '';
}

// Attach event listener
addProductButton.addEventListener('click', addProduct);

// Task 2//

const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item and update total price
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);

  updateTotalPrice(-price);
  item.remove();
}
  // Task 2: Create Remove button and attach event listener
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', removeItem);

  // Append product details and remove button
  li.appendChild(itemDetails);
  li.appendChild(removeBtn);
  cart.appendChild(li);

  updateTotalPrice(price);
  productNameInput.value = '';
  productPriceInput.value = '';
}

addProductButton.addEventListener('click', addProduct);



const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item and update total price
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);

  updateTotalPrice(-price);
  item.remove();
}

// Function to add a product to the cart with edge-case validation
function addProduct() {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  // Task 3: Edge Case Validation
  // Checks for empty name, NaN price, or price <= 0
  if (!name || isNaN(price) || price <= 0) {
    alert('Please enter a valid product name and a price greater than $0.');
    return;
  }

  const li = document.createElement('li');
  li.className = 'cart-item';
  li.dataset.price = price;

  const itemDetails = document.createElement('span');
  itemDetails.textContent = `${name} - $${price.toFixed(2)}`;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', removeItem);

  li.appendChild(itemDetails);
  li.appendChild(removeBtn);
  cart.appendChild(li);

  updateTotalPrice(price);
  productNameInput.value = '';
  productPriceInput.value = '';
}

addProductButton.addEventListener('click', addProduct);