// Array to store cart items
let cart = [];

// Function to add an item to the cart
function addToCart(itemName, price) {
  try {
    // Validate inputs
    if (!itemName || price <= 0 || isNaN(price)) {
      throw new Error("Invalid item or price");
    }

    // Check if the item already exists in the cart
    const existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
      // If found, increase quantity
      existingItem.quantity++;
    } else {
      // If not found, add new item
      cart.push({ name: itemName, price: price, quantity: 1 });
    }

    // Update the cart table
    displayCart();
  } catch (error) {
    alert("Error: " + error.message);
  }
}

// Function to remove item from cart
function removeItem(itemName) {
  cart = cart.filter(item => item.name !== itemName);
  displayCart();
}

// Function to display cart items in table
function displayCart() {
  const cartTableBody = document.querySelector("#cartTable tbody");
  cartTableBody.innerHTML = ""; // Clear previous data
  let total = 0;

  // Loop through cart array to display items
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    // Create table row dynamically
    const row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item.quantity}</td>
        <td>${itemTotal}</td>
        <td><button onclick="removeItem('${item.name}')">Remove</button></td>
      </tr>
    `;
    cartTableBody.innerHTML += row;
  }

  // Display total price
  document.getElementById("totalPrice").textContent = "Total: $" + total;
}
