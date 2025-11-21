// Initialize DOM elements
const cards = document.querySelectorAll('.list-products .card');
const totalPriceElement = document.querySelector('.total');

// Object to store cart state
let cartState = {};

// Initialize cart items
function initializeCart() {
  cards.forEach((card, index) => {
    const cardBody = card.parentElement;
    const title = card.querySelector('.card-title').textContent;
    const unitPrice = parseFloat(card.querySelector('.unit-price').textContent);
    const quantitySpan = card.querySelector('.quantity');
    const plusBtn = card.querySelector('.fa-plus-circle');
    const minusBtn = card.querySelector('.fa-minus-circle');
    const trashBtn = card.querySelector('.fa-trash-alt');
    const heartBtn = card.querySelector('.fa-heart');

    // Initialize cart state for this item
    cartState[index] = {
      title: title,
      unitPrice: unitPrice,
      quantity: 0,
      liked: false,
      cardBody: cardBody,
      quantitySpan: quantitySpan,
      heartBtn: heartBtn
    };

    // Plus button click handler
    plusBtn.addEventListener('click', () => {
      cartState[index].quantity++;
      updateQuantityDisplay(index);
      updateTotalPrice();
    });

    // Minus button click handler
    minusBtn.addEventListener('click', () => {
      if (cartState[index].quantity > 0) {
        cartState[index].quantity--;
        updateQuantityDisplay(index);
        updateTotalPrice();
      }
    });

    // Trash button click handler
    trashBtn.addEventListener('click', () => {
      cartState[index].cardBody.style.display = 'none';
      cartState[index].quantity = 0;
      updateTotalPrice();
    });

    // Heart button click handler
    heartBtn.addEventListener('click', () => {
      cartState[index].liked = !cartState[index].liked;
      updateHeartDisplay(index);
    });
  });
}

// Update quantity display
function updateQuantityDisplay(index) {
  cartState[index].quantitySpan.textContent = cartState[index].quantity;
}

// Update heart display color
function updateHeartDisplay(index) {
  const heartBtn = cartState[index].heartBtn;
  if (cartState[index].liked) {
    heartBtn.style.color = 'red';
  } else {
    heartBtn.style.color = 'black';
  }
}

// Calculate and update total price
function updateTotalPrice() {
  let total = 0;
  Object.values(cartState).forEach((item) => {
    total += item.unitPrice * item.quantity;
  });
  totalPriceElement.textContent = total + ' $';
}

// Start the cart when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeCart);
