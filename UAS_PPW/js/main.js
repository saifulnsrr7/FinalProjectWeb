/* =========================================================
   main.js — Perilaku bersama di seluruh halaman
   (loader, navbar scroll, dark mode, back to top, AOS)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. LOADING SPINNER ---------- */
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (loader) loader.classList.add('hide');
    }, 350);
  });

  /* ---------- 2. INIT AOS (Animate On Scroll) ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }

  /* ---------- 3. NAVBAR BERUBAH SAAT DI-SCROLL ---------- */
  const navbar = document.getElementById('mainNavbar');
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  handleNavbarScroll();
  window.addEventListener('scroll', handleNavbarScroll);

  // Tutup menu mobile otomatis saat link diklik
  document.querySelectorAll('.navbar-gunung .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const navCollapse = document.getElementById('navbarContent');
      if (navCollapse && navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  /* ---------- 4. DARK MODE ---------- */
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const htmlEl = document.documentElement;
  const currentTheme = localStorage.getItem('gunung-theme') || 'light';
  if (currentTheme === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
  }
  updateThemeIcons();

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = htmlEl.getAttribute('data-theme') === 'dark';
      if (isDark) {
        htmlEl.removeAttribute('data-theme');
        localStorage.setItem('gunung-theme', 'light');
      } else {
        htmlEl.setAttribute('data-theme', 'dark');
        localStorage.setItem('gunung-theme', 'dark');
      }
      updateThemeIcons();
    });
  });

  function updateThemeIcons() {
    const isDark = htmlEl.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-toggle-btn i').forEach(icon => {
      icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    });
  }

  /* ---------- 5. BACK TO TOP ---------- */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 6. TANDAI MENU AKTIF SESUAI HALAMAN ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-gunung .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

});
