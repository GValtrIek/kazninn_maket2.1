
const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

burgerBtn.addEventListener('click', function() {
    burgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

const cartModal = document.getElementById('cartModal');
const visitModal = document.getElementById('visitModal');
const closeButtons = document.querySelectorAll('.close');

document.querySelector('.cart button').addEventListener('click', function() {
  cartModal.classList.add('active');
});

document.querySelector('.visit-btn').addEventListener('click', function() {
  visitModal.classList.add('active');
});

closeButtons.forEach(button => {
  button.addEventListener('click', function() {
    cartModal.classList.remove('active');
    visitModal.classList.remove('active');
  });
});

window.addEventListener('click', function(event) {
  if (event.target === cartModal) {
    cartModal.classList.remove('active');
  }
  if (event.target === visitModal) {
    visitModal.classList.remove('active');
  }
});