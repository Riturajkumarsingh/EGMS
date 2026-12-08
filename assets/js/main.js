/**
 * EGMS EDUTECH Pvt. Ltd. — Main Interactive Controller & GSAP Choreography
 * -------------------------------------------------------------------------
 */

(function () {
  'use strict';

  const DATA = window.EGMS_DATA || {};
  const CONFIG = DATA.siteConfig || {};

  function getBasePath() {
    const meta = document.querySelector('meta[name="egms-base"]');
    if (meta && meta.content) return meta.content;
    const script = document.querySelector('script[src*="assets/js/main.js"]');
    if (script) {
      const src = script.getAttribute('src') || '';
      const idx = src.indexOf('assets/js/main.js');
      if (idx >= 0) return src.slice(0, idx) || './';
    }
    return './';
  }

  const BASE = getBasePath();

  function resolveUrl(rel) {
    if (!rel) return '#';
    if (/^(https?:|mailto:|tel:|#)/i.test(rel)) return rel;
    return BASE + rel.replace(/^\.\//, '');
  }

  // Inline SVG Country Flags (renders crisply across Windows, macOS, iOS, Android)
  function getFlagSvg(id) {
    const flags = {
      kazakhstan: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#00AFCA"/><circle cx="16" cy="16" r="6" fill="#FEC50C"/><path d="M5 7v18M8 9v14" stroke="#FEC50C" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      kyrgyzstan: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#E8112D"/><circle cx="16" cy="16" r="6.5" fill="#FFEF00"/><path d="M11 16h10M16 11v10M12.5 12.5l7 7M19.5 12.5l-7 7" stroke="#E8112D" stroke-width="1.1"/></svg>`,
      armenia: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="10.7" fill="#D90012"/><rect y="10.7" width="32" height="10.7" fill="#0033A0"/><rect y="21.4" width="32" height="10.6" fill="#F2A800"/></svg>`,
      tajikistan: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="9" fill="#CC0000"/><rect y="9" width="32" height="14" fill="#FFFFFF"/><rect y="23" width="32" height="9" fill="#006600"/><circle cx="16" cy="16" r="3" fill="#F8C300"/></svg>`,
      'west-indies': `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" fill="#7A1C33"/><circle cx="16" cy="18" r="7" fill="#F7C948"/><rect y="20" width="32" height="12" fill="#0A7084"/><path d="M16 7v11" stroke="#2B010B" stroke-width="1.8"/></svg>`
    };
    return flags[id] || '';
  }

  function showToast(msg) {
    let toast = document.getElementById('egms-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'egms-toast';
      toast.className = 'site-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  // 1. Dynamic Year, Flags, Configurable Social Links & Office Config
  function hydrateBrandConfig() {
    document.querySelectorAll('[data-current-year]').forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });

    document.querySelectorAll('[data-flag-id]').forEach((el) => {
      const id = el.getAttribute('data-flag-id');
      el.innerHTML = getFlagSvg(id);
    });

    const socials = CONFIG.socials || {};
    document.querySelectorAll('[data-social-key]').forEach((link) => {
      const key = link.getAttribute('data-social-key');
      const entry = socials[key];
      if (entry && entry.url && entry.url.trim() !== '') {
        link.href = entry.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      } else {
        link.href = resolveUrl('contact.html#connect');
        link.addEventListener('click', (e) => {
          e.preventDefault();
          showToast(`${entry?.label || key} profile URL can be updated in assets/js/data.js.`);
        });
      }
    });

    // Hydrate Contact Page Map / Address Confirmation Block
    const mapSlot = document.getElementById('office-map-slot');
    if (mapSlot) {
      if (CONFIG.addressConfirmed && CONFIG.mapEmbedUrl) {
        mapSlot.innerHTML = `<iframe class="map-embed-frame" src="${CONFIG.mapEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="EGMS EDUTECH Jaipur Office Location Map" allowfullscreen></iframe>`;
      } else {
        const mapsQuery = encodeURIComponent(CONFIG.officeAddress || '10 Sukh Vihar Gurjar Ki Thadi Jaipur 302019');
        mapSlot.innerHTML = `
          <div class="map-placeholder">
            <p class="eyebrow" style="margin-bottom:0.5rem;">Office Location Map</p>
            <h3 style="color:var(--color-deep-burgundy);margin-bottom:0.65rem;">Visit Our Jaipur Office</h3>
            <p style="font-size:0.93rem;color:var(--color-text-secondary);margin-bottom:1rem;">
              <strong>Primary Address:</strong> ${CONFIG.officeAddress || ''}<br>
              ${CONFIG.showAlternateAddressNote && CONFIG.alternateOfficeAddress ? `<span style="font-size:0.85rem;">Alternate listed address: ${CONFIG.alternateOfficeAddress}. Confirm active branch address &amp; set <code>mapEmbedUrl</code> in <code>assets/js/data.js</code> before production launch.</span>` : ''}
            </p>
            <a class="btn btn--burgundy btn--sm" href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer">
              <span>View Area on Google Maps</span>
            </a>
          </div>
        `;
      }
    }
  }

  // 2. Scroll Progress, Sticky Header & Floating Back-to-Top / WhatsApp Tools
  function initScrollAndFloatingTools() {
    const header = document.querySelector('.site-header');
    const progressBar = document.querySelector('.scroll-progress__bar');

    // Inject Floating Tools cleanly on every page
    if (!document.querySelector('.floating-tools')) {
      const tools = document.createElement('div');
      tools.className = 'floating-tools';
      const waNum = String(CONFIG.whatsappNumber || '919929302832').replace(/[^\d]/g, '');
      const waDefaultMsg = encodeURIComponent('Hello EGMS EDUTECH, I would like information about studying MBBS abroad.');
      tools.innerHTML = `
        <button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>
        </button>
        <a class="whatsapp-fab" href="https://wa.me/${waNum}?text=${waDefaultMsg}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with EGMS EDUTECH">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          <span>WhatsApp Counselling</span>
        </a>
      `;
      document.body.appendChild(tools);
    }

    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function updateScrollUI() {
      const y = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio})`;
      }
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 480);
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  // 3. Desktop Dropdown & Mobile Drawer Navigation
  function initNavigation() {
    const dropdownItem = document.querySelector('.nav-item--has-dropdown');
    const dropdownBtn = dropdownItem?.querySelector('.nav-link--dropdown');

    if (dropdownItem && dropdownBtn) {
      let closeTimer = null;

      function setDropdown(open) {
        clearTimeout(closeTimer);
        dropdownItem.classList.toggle('is-open', open);
        dropdownBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      dropdownItem.addEventListener('mouseenter', () => {
        setDropdown(true);
      });

      dropdownItem.addEventListener('mouseleave', () => {
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          setDropdown(false);
        }, 220);
      });

      dropdownBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = dropdownItem.classList.contains('is-open');
        // On touch or keyboard activation toggle cleanly; on desktop hover keep open on click
        if (window.matchMedia('(hover: none)').matches || e.detail === 0) {
          setDropdown(!isOpen);
        } else {
          setDropdown(true);
        }
      });

      document.addEventListener('click', (e) => {
        if (!dropdownItem.contains(e.target)) {
          setDropdown(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          setDropdown(false);
        }
      });
    }

    // Mobile Menu Drawer
    const menuToggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-backdrop');
    const closeBtn = document.querySelector('.mobile-drawer__close');
    const subToggle = document.querySelector('.mobile-submenu-toggle');
    const subMenu = document.querySelector('.mobile-submenu');

    function setDrawer(open) {
      if (!drawer || !backdrop || !menuToggle) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open) {
        closeBtn?.focus();
      } else {
        menuToggle.focus();
      }
    }

    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', () => {
        const nextState = !drawer.classList.contains('is-open');
        setDrawer(nextState);
      });
      closeBtn?.addEventListener('click', () => setDrawer(false));
      backdrop?.addEventListener('click', () => setDrawer(false));

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawer(false);
        }
      });
    }

    if (subToggle && subMenu) {
      subToggle.addEventListener('click', () => {
        const open = subMenu.classList.toggle('is-open');
        subToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }
  }

  // 4. Global Counselling Modal + University Details Modal
  function initModals() {
    let modal = document.getElementById('counselling-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'counselling-modal';
      modal.className = 'modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'modal-counselling-title');
      modal.setAttribute('aria-hidden', 'true');
      modal.innerHTML = `
        <div class="modal__backdrop" data-close-modal></div>
        <div class="modal__dialog">
          <button type="button" class="modal__close" data-close-modal aria-label="Close counselling dialog">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          <div class="modal__brand">
            <img class="modal__logo" src="${resolveUrl('assets/images/logo.webp')}" alt="EGMS EDUTECH Pvt. Ltd. Logo" width="46" height="46">
            <p class="eyebrow" style="margin-bottom:0;">EGMS EDUTECH · JAIPUR</p>
          </div>
          <h2 id="modal-counselling-title" style="font-size:clamp(1.5rem,2.4vw,2rem);color:var(--color-deep-burgundy);margin-bottom:0.45rem;">Book Your Free Counselling Session</h2>
          <p style="font-size:0.93rem;color:var(--color-text-secondary);margin-bottom:1.5rem;">Share your academic goals and preferred destination to receive personalized guidance from our Jaipur advisory team.</p>
          <div id="modal-form-mount"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    const mount = document.getElementById('modal-form-mount');
    if (mount && window.EGMS_FORMS) {
      mount.innerHTML = window.EGMS_FORMS.buildFormMarkup('modal-counselling', '');
      const formEl = mount.querySelector('.enquiry-form');
      window.EGMS_FORMS.attachFormBehavior(formEl);
    }

    let lastFocused = null;

    function openCounsellingModal(destination) {
      lastFocused = document.activeElement;
      if (destination) {
        const destSelect = modal.querySelector('[name="destination"]');
        if (destSelect) {
          Array.from(destSelect.options).forEach((opt) => {
            if (opt.value.toLowerCase() === destination.toLowerCase()) {
              destSelect.value = opt.value;
            }
          });
        }
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      const firstInput = modal.querySelector('input');
      setTimeout(() => firstInput?.focus(), 60);
    }

    function closeCounsellingModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-counselling]');
      if (trigger) {
        e.preventDefault();
        openCounsellingModal(trigger.getAttribute('data-destination') || '');
        return;
      }
      if (e.target.closest('[data-close-modal]')) {
        closeCounsellingModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeCounsellingModal();
      }
    });

    window.EGMS_OPEN_MODAL = openCounsellingModal;
  }

  // 5. Interactive Admission Timeline
  function initAdmissionTimeline() {
    const timeline = document.getElementById('admission-timeline');
    if (!timeline) return;

    const stepsData = DATA.admissionSteps || [];
    const buttons = Array.from(timeline.querySelectorAll('.process-step'));
    const progressEl = timeline.querySelector('.process-timeline__progress');
    const detailBadge = document.getElementById('process-detail-badge');
    const detailHeading = document.getElementById('process-detail-heading');
    const detailCopy = document.getElementById('process-detail-copy');

    function setActiveStep(idx) {
      const item = stepsData[idx];
      if (!item) return;

      buttons.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === idx);
        btn.classList.toggle('is-completed', i < idx);
        btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
      });

      const pct = (idx + 1) / Math.max(buttons.length, 1);
      if (progressEl) {
        const isMobile = window.matchMedia('(max-width: 980px)').matches;
        progressEl.style.transform = isMobile ? `scaleY(${pct})` : `scaleX(${pct})`;
      }

      if (detailBadge) detailBadge.textContent = item.step;
      if (detailHeading) detailHeading.textContent = `${item.step} — ${item.title}`;
      if (detailCopy) detailCopy.textContent = item.summary;
    }

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => setActiveStep(i));
    });

    window.addEventListener('resize', () => {
      const activeIdx = buttons.findIndex((b) => b.classList.contains('is-active'));
      if (activeIdx >= 0) setActiveStep(activeIdx);
    });

    setActiveStep(0);
  }

  // 6. University Showcase (Configurable + Country Filter + Search + Empty State)
  function initUniversityShowcase() {
    const container = document.getElementById('university-showcase-grid');
    if (!container) return;

    const universities = Array.isArray(DATA.universities) ? DATA.universities : [];
    const filterButtons = Array.from(document.querySelectorAll('[data-uni-filter]'));
    const searchInput = document.getElementById('uni-search-input');

    let activeCountry = 'All';
    let searchQuery = '';

    function render() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = universities.filter((uni) => {
        const matchCountry = activeCountry === 'All' || (uni.country || '').toLowerCase() === activeCountry.toLowerCase();
        const hay = `${uni.name || ''} ${uni.country || ''} ${uni.city || ''} ${uni.program || ''}`.toLowerCase();
        const matchSearch = !q || hay.includes(q);
        return matchCountry && matchSearch;
      });

      if (filtered.length > 0) {
        container.className = 'uni-grid';
        container.innerHTML = filtered
          .map(
            (uni) => `
            <article class="uni-card">
              <div class="uni-card__media">
                <img src="${resolveUrl(uni.image || 'assets/images/dest-kazakhstan.webp')}" alt="${uni.name} campus" loading="lazy" width="720" height="450">
              </div>
              <div class="uni-card__body">
                <span class="uni-card__country">${uni.country}${uni.city ? ' · ' + uni.city : ''}</span>
                <h3 class="uni-card__title">${uni.name}</h3>
                <p class="uni-card__program">${uni.program || 'Medical Program'}</p>
                <p style="font-size:0.9rem;color:var(--color-text-secondary);margin-bottom:1.1rem;">${uni.summary || ''}</p>
                <div class="uni-card__actions">
                  <button type="button" class="btn btn--outline btn--sm" data-uni-details="${uni.id}">View Details</button>
                  <button type="button" class="btn btn--burgundy btn--sm" data-open-counselling data-destination="${uni.country}">Enquire Now</button>
                </div>
              </div>
            </article>
          `
          )
          .join('');
      } else {
        const hasFilterActive = activeCountry !== 'All' || q !== '';
        const filterLabel = activeCountry !== 'All' ? activeCountry : 'your selected criteria';
        container.className = '';
        container.innerHTML = `
          <div class="uni-empty">
            <div>
              <div class="uni-empty__icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <h3>${
                universities.length === 0
                  ? 'Verified University Shortlists Prepared During Counselling'
                  : 'No Verified Universities Match Your Filter'
              }</h3>
              <p>${
                universities.length === 0
                  ? `To protect accuracy and ensure alignment with the latest intake notifications and official NMC / university eligibility rules${hasFilterActive ? ' for ' + filterLabel : ''}, EGMS EDUTECH shares verified university profiles individually during counselling.`
                  : 'Try clearing your search filter or speak directly with a counsellor for the latest available university options.'
              }</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
                <button type="button" class="btn btn--primary" data-open-counselling data-destination="${activeCountry !== 'All' ? activeCountry : ''}">
                  <span>Request Verified University Information</span>
                </button>
                ${
                  hasFilterActive
                    ? `<button type="button" class="btn btn--outline" id="uni-reset-filters">Reset Filters</button>`
                    : ''
                }
              </div>
            </div>
            <div class="uni-empty__panel">
              <p class="eyebrow" style="margin-bottom:0.85rem;">WHAT YOU RECEIVE IN COUNSELLING</p>
              <ul class="uni-empty__list">
                <li><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Country-by-country academic structure &amp; medium overview</span></li>
                <li><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Current intake eligibility &amp; documentation checklist</span></li>
                <li><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Guidance to verify latest official NMC &amp; university rules</span></li>
              </ul>
            </div>
          </div>
        `;

        const resetBtn = document.getElementById('uni-reset-filters');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeCountry = 'All';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            filterButtons.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-uni-filter') === 'All'));
            render();
          });
        }
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCountry = btn.getAttribute('data-uni-filter') || 'All';
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        render();
      });
    }

    container.addEventListener('click', (e) => {
      const detBtn = e.target.closest('[data-uni-details]');
      if (!detBtn) return;
      const id = detBtn.getAttribute('data-uni-details');
      const uni = universities.find((u) => u.id === id);
      if (uni) {
        showToast(`${uni.name} (${uni.country}) — Request official brochure via counselling.`);
        if (window.EGMS_OPEN_MODAL) window.EGMS_OPEN_MODAL(uni.country);
      }
    });

    render();
  }

  // 7. Testimonials Carousel (Hidden when TESTIMONIALS_DATA is empty)
  function initTestimonials() {
    const section = document.getElementById('testimonials');
    if (!section) return;

    const list = Array.isArray(DATA.testimonials) ? DATA.testimonials : [];
    if (list.length === 0) {
      section.hidden = true;
      return;
    }

    section.hidden = false;
    const track = section.querySelector('.testimonial-track');
    const dotsWrap = section.querySelector('.testimonial-dots');
    const prevBtn = section.querySelector('[data-testimonial-prev]');
    const nextBtn = section.querySelector('[data-testimonial-next]');

    if (!track || !dotsWrap) return;

    track.innerHTML = list
      .map(
        (item) => `
        <article class="testimonial-slide">
          <div class="testimonial-slide__photo">
            <img src="${resolveUrl(item.photo || 'assets/images/why-choose-student.webp')}" alt="${item.name}" loading="lazy" width="440" height="550">
          </div>
          <div>
            <svg class="testimonial-slide__quote-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.76-2.24 5-5 5v-2c1.65 0 3-1.35 3-3v-3zm10 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.76-2.24 5-5 5v-2c1.65 0 3-1.35 3-3v-3z"/></svg>
            <p class="testimonial-slide__text">"${item.quote}"</p>
            <p class="testimonial-slide__author">${item.name}</p>
            <p class="testimonial-slide__dest">Study Destination: ${item.destination}</p>
            ${
              item.videoUrl
                ? `<a class="btn btn--outline btn--sm" style="margin-top:1rem;" href="${item.videoUrl}" target="_blank" rel="noopener noreferrer">Watch Video Story</a>`
                : ''
            }
          </div>
        </article>
      `
      )
      .join('');

    let index = 0;
    dotsWrap.innerHTML = list
      .map((_, i) => `<button type="button" class="testimonial-dot${i === 0 ? ' is-active' : ''}" aria-label="Show testimonial ${i + 1}"></button>`)
      .join('');

    const dots = Array.from(dotsWrap.querySelectorAll('.testimonial-dot'));

    function go(nextIdx) {
      index = (nextIdx + list.length) % list.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    prevBtn?.addEventListener('click', () => go(index - 1));
    nextBtn?.addEventListener('click', () => go(index + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  }

  // 8. Accessible FAQ Accordion
  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll('.faq-item'));
    if (items.length === 0) return;

    items.forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const willOpen = !item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // 9. Blog Detail Share Actions
  function initShareButtons() {
    const shareBar = document.querySelector('[data-share-bar]');
    if (!shareBar) return;

    const url = window.location.href;
    const title = document.title;

    shareBar.querySelector('[data-share="whatsapp"]')?.setAttribute(
      'href',
      `https://wa.me/?text=${encodeURIComponent(title + ' — ' + url)}`
    );
    shareBar.querySelector('[data-share="linkedin"]')?.setAttribute(
      'href',
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
    );
    shareBar.querySelector('[data-share="x"]')?.setAttribute(
      'href',
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
    );

    const copyBtn = shareBar.querySelector('[data-share="copy"]');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url).then(() => showToast('Article link copied to clipboard.'));
        }
      });
    }
  }

  // 10. Blog Category Filter (on blog.html)
  function initBlogFilter() {
    const pills = Array.from(document.querySelectorAll('[data-blog-filter]'));
    const cards = Array.from(document.querySelectorAll('[data-blog-category]'));
    if (pills.length === 0 || cards.length === 0) return;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.getAttribute('data-blog-filter');
        pills.forEach((p) => p.classList.toggle('is-active', p === pill));
        cards.forEach((card) => {
          const match = cat === 'All' || card.getAttribute('data-blog-category') === cat;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  // 11. GSAP + ScrollTrigger Motion (Respects prefers-reduced-motion)
  function initAnimations() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof window.gsap === 'undefined') return;

    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Hero Entrance
    const heroItems = document.querySelectorAll('.hero__content > *');
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    const heroVisual = document.querySelector('.hero__orbital');
    if (heroVisual) {
      gsap.from(heroVisual, {
        y: 28,
        scale: 0.97,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    const heroPills = document.querySelectorAll('.hero__pill');
    if (heroPills.length) {
      gsap.from(heroPills, {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.35,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    }

    if (typeof window.ScrollTrigger === 'undefined') return;

    // Scroll-triggered reveals
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Staggered Grids
    document.querySelectorAll('[data-stagger-group]').forEach((group) => {
      const children = group.children;
      if (!children.length) return;
      gsap.from(children, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Subtle Image Parallax
    document.querySelectorAll('[data-parallax]').forEach((img) => {
      gsap.to(img, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement || img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateBrandConfig();
    initNavigation();
    initModals();
    initScrollAndFloatingTools();
    initAdmissionTimeline();
    initUniversityShowcase();
    initTestimonials();
    initFaqAccordion();
    initShareButtons();
    initBlogFilter();

    if (typeof window.lucide !== 'undefined' && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    initAnimations();
  });
})();
