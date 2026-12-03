
const navButtons = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');

const currentPage = document.getElementById('current-page');
const footerPage = document.getElementById('footer-page');

// Switch between sections
function showPage(pageName) {
  const target = document.getElementById(pageName);

  if (!target) return;

  pages.forEach(page => {
    page.classList.toggle('active', page.id === pageName);
  });

  navButtons.forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.page === pageName
    );
  });

  const label = pageName.toUpperCase();

  currentPage.textContent = label;
  footerPage.textContent = label;

  window.history.replaceState(null, '', `#${pageName}`);

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Sidebar navigation
navButtons.forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

// Home page buttons
document.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.go);
  });
});

// Logo click returns to Home
document.querySelector('.brand').addEventListener('click', event => {
  event.preventDefault();
  showPage('home');
});

// Dark and light mode
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Open the correct section from the URL hash
const initialPage = window.location.hash.replace('#', '');

showPage(
  document.getElementById(initialPage)
    ? initialPage
    : 'home'
);
