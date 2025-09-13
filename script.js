// Basic interactivity: mobile menu, filters, property view/contact actions, contact form handler

document.addEventListener('DOMContentLoaded', function() {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    if(nav.classList.contains('open')) {
      nav.style.display = 'block';
    } else {
      nav.style.display = '';
    }
  });

  // Filtering
  const typeFilter = document.getElementById('typeFilter');
  const priceFilter = document.getElementById('priceFilter');
  const searchInput = document.getElementById('searchInput');
  const propertiesGrid = document.getElementById('propertiesGrid');
  const propertyCards = Array.from(propertiesGrid.querySelectorAll('.property-card'));

  function applyFilters() {
    const type = typeFilter.value;
    const price = priceFilter.value;
    const q = (searchInput.value || '').trim().toLowerCase();

    propertyCards.forEach(card => {
      let visible = true;
      const cardType = card.dataset.type;
      const cardPrice = Number(card.dataset.price);
      const title = (card.dataset.title || '').toLowerCase();

      // Type filter
      if(type !== 'all' && cardType !== type) visible = false;

      // Price filter
      if(price !== 'any') {
        const [min, max] = price.split('-').map(Number);
        if(!(cardPrice >= min && cardPrice <= (max || 999999999))) visible = false;
      }

      // Search
      if(q && !title.includes(q)) visible = false;

      card.style.display = visible ? '' : 'none';
    });
  }

  typeFilter.addEventListener('change', applyFilters);
  priceFilter.addEventListener('change', applyFilters);
  searchInput.addEventListener('input', applyFilters);

  // Card buttons (view/contact)
  propertiesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const card = e.target.closest('.property-card');
    if(!card) return;

    const title = card.dataset.title || 'Obyekt';
    const action = btn.dataset.action;

    if(action === 'view') {
      // Simple modal-lite: open new window/tab with details stub (could be improved)
      alert('Batafsil maʼlumot: ' + title + '\n\nBu demo versiya. Toʻliq sahifa ishlab chiqilishi mumkin.');
    } else if(action === 'contact') {
      // Scroll to contact and prefill message
      document.querySelector('#contact textarea').value = `Men bu obyekt haqida ma'lumot olishni xohlayman: ${title}`;
      document.querySelector('#contact input[name="name"]').focus();
      window.location.hash = '#contact';
    }
  });

  // Contact form
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    // Demo: here you would POST to server. For demo, just show success message.
    contactForm.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
    setTimeout(() => {
      alert(`Rahmat, ${name}! Biz siz bilan tez orada bog'lanamiz.\n\nYuborilgan email: ${email}\nXabar: ${message}`);
      contactForm.reset();
      contactForm.querySelectorAll('input, textarea, button').forEach(el => el.disabled = false);
    }, 800);
  });
});
