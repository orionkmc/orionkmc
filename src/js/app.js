import { createIcons, icons } from 'lucide';

createIcons({ icons });

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

window.openModal = function(src) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');

  if (!modal || !modalImg) return;

  modalImg.src = src;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  setTimeout(() => {
    modal.classList.remove('opacity-0');
    modalImg.classList.remove('scale-95');
    modalImg.classList.add('scale-100');
  }, 10);
};

window.closeModal = function() {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');

  if (!modal || !modalImg) return;

  modal.classList.add('opacity-0');
  modalImg.classList.remove('scale-100');
  modalImg.classList.add('scale-95');

  setTimeout(() => {
    modal.classList.add('hidden');
    document.body.style.overflow = ''; 
    modalImg.src = ''; 
  }, 300);
};

document.addEventListener('keydown', function(event) {
  if (event.key === "Escape") {
    window.closeModal();
  }
});
