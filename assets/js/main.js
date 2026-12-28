// AIR TECH ENGG — Interactive UI, Animations, Filtering & Product Detail Modal

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initScrollReveal();
  initCounters();
  initProductsPage();
  initProductModal();
  initContactForm();
});

/* 1. Sticky Header */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* 2. Mobile Navigation Drawer */
function initMobileDrawer() {
  const openBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  if (!openBtn || !drawer || !backdrop) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  openBtn.addEventListener('click', () => setOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

/* 3. Scroll Reveal Observer */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach((el) => observer.observe(el));
}

/* 4. Animated Stat Counters */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const animate = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => obs.observe(c));
}

/* 5. Products Page Rendering & Filtering */
function initProductsPage() {
  const grid = document.getElementById('productsGrid');
  if (!grid || !window.AIRTECH_PRODUCTS) return;

  const filterTabs = document.querySelectorAll('.filter-tab');
  const searchInput = document.getElementById('productSearch');
  let activeGroup = 'all';
  let searchQuery = '';

  const render = () => {
    const filtered = window.AIRTECH_PRODUCTS.filter((p) => {
      const matchGroup = activeGroup === 'all' || p.group === activeGroup;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.applications.some((a) => a.toLowerCase().includes(q));
      return matchGroup && matchSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 56px 20px; background: var(--bg-white); border-radius: var(--radius-lg); border: 1px solid var(--bg-border);">
          <h3 style="margin-bottom: 8px;">No matching equipment found</h3>
          <p style="color: var(--text-muted); margin-bottom: 18px;">Try another keyword or contact our engineering team for custom-built solutions.</p>
          <a href="${window.getWhatsAppUrl('Custom Engineering Solution')}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Enquire on WhatsApp</a>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card" id="${p.id}">
        <div class="product-thumb">
          <img src="${p.image}" alt="${p.name} — AIR TECH ENGG" loading="lazy">
          <span class="product-cat-badge">${p.groupLabel}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.shortDesc}</p>
          <div class="product-tags">
            ${p.applications.slice(0, 2).map((a) => `<span class="product-tag">${a}</span>`).join('')}
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-sm" data-product-detail="${p.id}">View Details</button>
            <a href="${window.getWhatsAppUrl(p.name)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">WhatsApp</a>
          </div>
        </div>
      </article>`
      )
      .join('');
  };

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeGroup = tab.getAttribute('data-group') || 'all';
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      render();
    });
  }

  render();

  // Deep link via URL hash (e.g., products.html#centrifugal-blowers)
  const hashId = window.location.hash.replace('#', '');
  if (hashId && window.AIRTECH_PRODUCTS.some((p) => p.id === hashId)) {
    setTimeout(() => openProductModal(hashId), 200);
  }
}

/* 6. Product Detail Modal (Available on Home & Products pages) */
let modalBackdropEl = null;

function initProductModal() {
  modalBackdropEl = document.getElementById('productModal');
  if (!modalBackdropEl) return;

  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeProductModal);

  modalBackdropEl.addEventListener('click', (e) => {
    if (e.target === modalBackdropEl) closeProductModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdropEl.classList.contains('open')) {
      closeProductModal();
    }
  });

  // Event delegation for any [data-product-detail] button
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-product-detail]');
    if (!btn) return;
    const id = btn.getAttribute('data-product-detail');
    openProductModal(id);
  });
}

function openProductModal(productId) {
  if (!modalBackdropEl || !window.AIRTECH_PRODUCTS) return;
  const p = window.AIRTECH_PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const titleEl = document.getElementById('modalProductTitle');
  const groupEl = document.getElementById('modalProductGroup');
  const bodyEl = document.getElementById('modalProductBody');

  if (titleEl) titleEl.textContent = p.name;
  if (groupEl) groupEl.textContent = p.groupLabel;

  let specsHtml = '';
  if (p.specsTable) {
    specsHtml = `
      <table class="spec-table">
        <thead>
          <tr>${p.specsTable.headers.map((h) => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${p.specsTable.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>`;
  } else if (p.specs) {
    specsHtml = `
      <table class="spec-table">
        <tbody>
          ${p.specs.map((s) => `<tr><th>${s.label}</th><td>${s.value}</td></tr>`).join('')}
        </tbody>
      </table>`;
  }

  const relatedItems = (p.related || [])
    .map((rid) => window.AIRTECH_PRODUCTS.find((x) => x.id === rid))
    .filter(Boolean);

  const displayImg = p.image;
  const catalogueUrl = p.brochureImage || 'assets/images/catalogues/master-catalogue.png';

  bodyEl.innerHTML = `
    <div class="modal-grid">
      <div>
        <div class="modal-image-box">
          <img src="${displayImg}" alt="${p.name}">
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
          <a href="${window.getWhatsAppUrl(p.name)}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="flex:1;">
            Enquire on WhatsApp
          </a>
          <a href="${catalogueUrl}" target="_blank" rel="noopener" class="btn btn-outline" style="flex:1;">
            Download Catalogue
          </a>
          <a href="contact.html?product=${encodeURIComponent(p.name)}" class="btn btn-primary" style="width:100%;">
            Request Quotation
          </a>
        </div>
      </div>
      <div>
        <p style="font-size:1rem; color:var(--text-charcoal); margin-bottom:14px;">${p.overview}</p>
        <div style="background:var(--bg-light); padding:14px 16px; border-radius:var(--radius-md); border-left:4px solid var(--brand-royal); font-size:0.9rem;">
          <strong style="color:var(--brand-blue);">Working Principle:</strong> ${p.principle}
        </div>

        <div class="modal-section">
          <h4>Key Features</h4>
          <ul class="bullet-list">
            ${p.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Typical Applications</h4>
          <ul class="bullet-list">
            ${p.applications.map((a) => `<li>${a}</li>`).join('')}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Technical Specifications</h4>
          ${specsHtml}
        </div>

        <div class="modal-section">
          <h4>Customisation Options</h4>
          <ul class="bullet-list">
            ${p.options.map((o) => `<li>${o}</li>`).join('')}
          </ul>
        </div>

        ${
          relatedItems.length
            ? `<div class="modal-section">
                <h4>Related Products</h4>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                  ${relatedItems
                    .map(
                      (r) =>
                        `<button type="button" class="btn btn-outline btn-sm" data-product-detail="${r.id}">${r.name}</button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    </div>
  `;

  modalBackdropEl.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  if (!modalBackdropEl) return;
  modalBackdropEl.classList.remove('open');
  document.body.style.overflow = '';
}

/* 7. Contact / Quotation Form */
function initContactForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  // Pre-select product if ?product= is in URL
  const params = new URLSearchParams(window.location.search);
  const preProduct = params.get('product');
  const productSelect = document.getElementById('enquiryProduct');
  if (preProduct && productSelect) {
    Array.from(productSelect.options).forEach((opt) => {
      if (opt.value.toLowerCase() === preProduct.toLowerCase()) {
        opt.selected = true;
      }
    });
  }

  const statusEl = document.getElementById('formStatus');
  const waBtn = document.getElementById('sendViaWhatsApp');

  const buildSummary = () => {
    const name = document.getElementById('enquiryName')?.value.trim() || '';
    const company = document.getElementById('enquiryCompany')?.value.trim() || '';
    const mobile = document.getElementById('enquiryMobile')?.value.trim() || '';
    const email = document.getElementById('enquiryEmail')?.value.trim() || '';
    const product = productSelect?.value || '';
    const message = document.getElementById('enquiryMessage')?.value.trim() || '';
    return `Enquiry for AIR TECH ENGG\nName: ${name}\nCompany: ${company}\nMobile: ${mobile}\nEmail: ${email}\nProduct: ${product}\nRequirement: ${message}`;
  };

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      if (!form.reportValidity()) return;
      const url = `https://wa.me/${window.AIRTECH_WHATSAPP}?text=${encodeURIComponent(buildSummary())}`;
      window.open(url, '_blank', 'noopener');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const product = productSelect?.value || 'Industrial Equipment';
    const subject = encodeURIComponent(`Quotation Enquiry: ${product} — AIR TECH ENGG Website`);
    const body = encodeURIComponent(buildSummary());
    if (statusEl) {
      statusEl.className = 'form-status success';
      statusEl.textContent = 'Thank you! Your email client is opening to send this quotation request directly to airtechengg@live.com. You can also click "Send via WhatsApp" for instant response.';
    }
    window.location.href = `mailto:airtechengg@live.com?cc=narashima1957@gmail.com&subject=${subject}&body=${body}`;
  });
}
