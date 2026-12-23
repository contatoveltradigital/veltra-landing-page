// Inicializa ícones Lucide
lucide.createIcons();

// Menu Mobile
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('menu-icon-open');
const iconClose = document.getElementById('menu-icon-close');
let menuIsOpen = false;

function toggleMenu() {
  menuIsOpen = !menuIsOpen;
  menuBtn.setAttribute('aria-expanded', String(menuIsOpen));
  if (menuIsOpen) {
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    mobileMenu.style.opacity = '1';
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
  } else {
    mobileMenu.style.maxHeight = '0px';
    mobileMenu.style.opacity = '0';
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
  }
}

menuBtn.addEventListener('click', toggleMenu);

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    if (menuIsOpen) toggleMenu();
  });
});

// Acordeão FAQ
document.querySelectorAll('.accordion-item').forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  const content = item.querySelector('.accordion-content');

  trigger.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');

    // Fecha todos os outros itens
    document.querySelectorAll('.accordion-item').forEach(other => {
      other.classList.remove('open');
      other.querySelector('.accordion-content').style.maxHeight = null;
    });

    // Alterna o item clicado
    if (!isOpen) {
      item.classList.add('open');
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
});

// Header com sombra ao rolar
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 12) {
    header.classList.add('shadow-lg', 'shadow-black/20');
  } else {
    header.classList.remove('shadow-lg', 'shadow-black/20');
  }
});