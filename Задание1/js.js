const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

burgerBtn.addEventListener('click', function() {
    burgerBtn.classList.toggle('active');
    navMenu.classList.toggle('active');

    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

document.addEventListener('click', function(event) {
    const isClickInsideMenu = navMenu.contains(event.target);
    const isClickOnBurger = burgerBtn.contains(event.target);
    
    if (!isClickInsideMenu && !isClickOnBurger && navMenu.classList.contains('active')) {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');

const bookButtons = document.querySelectorAll('.cta-btn');

function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModalFunc() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

bookButtons.forEach(button => {
  button.addEventListener('click', openModal);
});

closeModal.addEventListener('click', closeModalFunc);

modal.addEventListener('click', function(event) {
  if (event.target === modal) {
    closeModalFunc();
  }
});
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape' && modal.classList.contains('active')) {
    closeModalFunc();
  }
});
const modalForm = document.querySelector('.modal-form');
modalForm.addEventListener('submit', function(event) {
  event.preventDefault(); 

  alert('Thank you! We will contact you soon to schedule your free session.');
  closeModalFunc();

  modalForm.reset();
});
