// =========================================================
//  RESTAURANT WEBSITE — jsFunctions.js
// =========================================================

/* ---------- Navbar Toggle ---------- */
function initNavbar() {
  const toggle = document.getElementById('menuToggle');
  const navUl = document.querySelector('nav ul');

  if (!toggle || !navUl) return;

  toggle.addEventListener('click', () => {
    navUl.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !navUl.contains(e.target)) {
      navUl.classList.remove('open');
    }
  });
}

/* ---------- Dark Mode ---------- */
function initDarkMode() {
  const btn = document.getElementById('darkModeToggle');

  if (!btn) return;

  const savedTheme = localStorage.getItem('theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);

  btn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const currentTheme =
      document.documentElement.getAttribute('data-theme');

    const nextTheme =
      currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute(
      'data-theme',
      nextTheme
    );

    localStorage.setItem('theme', nextTheme);

    btn.textContent =
      nextTheme === 'dark' ? '☀️' : '🌙';
  });
}

/* ---------- Menu Filter ---------- */
function initMenuFilter() {
  const buttons = document.querySelectorAll('.filter-tabs button');
  const cards = document.querySelectorAll('.menu-card');

  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {

      buttons.forEach((b) => {
        b.classList.remove('active');
      });

      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach((card) => {

        const shouldShow =
          filter === 'all' ||
          card.dataset.category === filter;

        card.style.display = shouldShow ? '' : 'none';
      });
    });
  });
}

/* ---------- Gallery Lightbox ---------- */
function initLightbox() {

  const lightbox = document.getElementById('lightbox');
  const lightImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');

  const items = document.querySelectorAll('.gallery-item');

  if (!lightbox || !lightImg) return;

  items.forEach((item) => {

    item.addEventListener('click', () => {

      const img = item.querySelector('img');

      lightImg.src = img.src;
      lightImg.alt = img.alt;

      lightbox.classList.add('open');

      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });
}

/* ---------- Review Form Submission ---------- */
function initReviewForm() {

  const form = document.getElementById('reviewForm');

  if (!form) return;

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    const name =
      form.querySelector('#reviewName').value.trim();

    const rating =
      form.querySelector('#reviewRating').value;

    const text =
      form.querySelector('#reviewText').value.trim();

    if (!name || !text) {
      showToast('Please fill all fields.', 'error');
      return;
    }

    const tbody =
      document.querySelector('#reviewsTable tbody');

    if (tbody) {

      const stars =
        '★'.repeat(Number(rating)) +
        '☆'.repeat(5 - Number(rating));

      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${name}</td>
        <td class="review-stars">${stars}</td>
        <td>${text}</td>
        <td>
          <span class="badge badge-yellow">
            Pending
          </span>
        </td>
      `;

      tbody.prepend(row);
    }

    showToast(
      'Review submitted! Thank you.',
      'success'
    );

    form.reset();
  });
}

/* ---------- Booking Form ---------- */
function initBookingForm() {

  const form = document.getElementById('bookingForm');

  if (!form) return;

  const today =
    new Date().toISOString().split('T')[0];

  const dateInput =
    form.querySelector('#bookingDate');

  if (dateInput) {
    dateInput.min = today;
  }

  form.addEventListener('submit', (e) => {

    e.preventDefault();

    showToast(
      '🎉 Table booked successfully! We look forward to seeing you.',
      'success'
    );

    form.reset();
  });
}

/* ---------- Toast Notification ---------- */
function showToast(message, type = 'success') {

  let toast = document.getElementById('toastNotif');

  if (!toast) {

    toast = document.createElement('div');

    toast.id = 'toastNotif';

    document.body.appendChild(toast);
  }

  toast.className =
    type === 'success'
      ? 'toast toast-success'
      : 'toast toast-error';

  toast.textContent = message;

  toast.style.opacity = '1';

  clearTimeout(toast._timer);

  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
  }, 3500);
}

/* ---------- Table Row Highlight ---------- */
function initTableHighlight() {

  const rows =
    document.querySelectorAll('tbody tr');

  rows.forEach((row) => {

    row.addEventListener('click', () => {

      rows.forEach((r) => {
        r.classList.remove('table-row-selected');
      });

      row.classList.toggle('table-row-selected');
    });
  });
}

/* ---------- Scroll Reveal Animation ---------- */
function initScrollReveal() {

  const elements =
    document.querySelectorAll(
      '.card, .feature-item, .gallery-item'
    );

  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('reveal-visible');
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  elements.forEach((el) => {

    el.classList.add('reveal-hidden');

    observer.observe(el);
  });
}

/* ---------- INIT ALL ---------- */
document.addEventListener('DOMContentLoaded', () => {

  initNavbar();

  initDarkMode();

  initMenuFilter();

  initLightbox();

  initReviewForm();

  initBookingForm();

  initTableHighlight();

  initScrollReveal();
});