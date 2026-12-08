/**
 * EGMS EDUTECH Pvt. Ltd. — Enquiry Form Validation & WhatsApp / API Handler
 * -------------------------------------------------------------------------
 * Supports both inline page forms and the global Counselling Modal form.
 * - Validates full name, Indian 10-digit mobile number, email, qualification,
 *   destination, and consent checkbox.
 * - Uses SITE_CONFIG.apiEndpoint if configured, or builds a clean URL-encoded
 *   WhatsApp enquiry message to +91 99293 02832.
 * - Never fabricates a "sent" confirmation if no backend transmission occurred.
 */

(function () {
  'use strict';

  function getConfig() {
    return (window.EGMS_DATA && window.EGMS_DATA.siteConfig) || {
      whatsappNumber: '919929302832',
      phonePrimary: '+91 99293 02832',
      email: 'egmsedu@gmail.com',
      apiEndpoint: ''
    };
  }

  function normalizeIndianMobile(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  }

  function isValidIndianMobile(raw) {
    const clean = normalizeIndianMobile(raw);
    return /^[6-9]\d{9}$/.test(clean);
  }

  function isValidEmail(raw) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(raw || '').trim());
  }

  function setFieldError(fieldWrap, hasError, message) {
    if (!fieldWrap) return;
    fieldWrap.classList.toggle('has-error', hasError);
    const errEl = fieldWrap.querySelector('.form-error');
    if (errEl && message) {
      errEl.textContent = message;
    }
    const input = fieldWrap.querySelector('.form-control, input[type="checkbox"]');
    if (input) {
      input.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    }
  }

  function validateForm(form) {
    let valid = true;
    const values = {};

    const nameInput = form.querySelector('[name="fullName"]');
    const phoneInput = form.querySelector('[name="mobile"]');
    const emailInput = form.querySelector('[name="email"]');
    const qualInput = form.querySelector('[name="qualification"]');
    const destInput = form.querySelector('[name="destination"]');
    const msgInput = form.querySelector('[name="message"]');
    const consentInput = form.querySelector('[name="consent"]');

    // Full Name
    const nameVal = (nameInput?.value || '').trim();
    const nameWrap = nameInput?.closest('.form-field');
    if (nameVal.length < 2) {
      setFieldError(nameWrap, true, 'Please enter the student\'s full name.');
      valid = false;
    } else {
      setFieldError(nameWrap, false);
      values.fullName = nameVal;
    }

    // Mobile Number (Indian 10-digit)
    const phoneVal = (phoneInput?.value || '').trim();
    const phoneWrap = phoneInput?.closest('.form-field');
    if (!isValidIndianMobile(phoneVal)) {
      setFieldError(phoneWrap, true, 'Enter a valid 10-digit Indian mobile number (starting with 6–9).');
      valid = false;
    } else {
      setFieldError(phoneWrap, false);
      values.mobile = '+91 ' + normalizeIndianMobile(phoneVal);
    }

    // Email Address
    const emailVal = (emailInput?.value || '').trim();
    const emailWrap = emailInput?.closest('.form-field');
    if (!isValidEmail(emailVal)) {
      setFieldError(emailWrap, true, 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailWrap, false);
      values.email = emailVal;
    }

    // Qualification
    const qualVal = (qualInput?.value || '').trim();
    const qualWrap = qualInput?.closest('.form-field');
    if (!qualVal) {
      setFieldError(qualWrap, true, 'Please select your current academic qualification.');
      valid = false;
    } else {
      setFieldError(qualWrap, false);
      values.qualification = qualVal;
    }

    // Destination
    const destVal = (destInput?.value || '').trim();
    const destWrap = destInput?.closest('.form-field');
    if (!destVal) {
      setFieldError(destWrap, true, 'Please select a preferred study destination.');
      valid = false;
    } else {
      setFieldError(destWrap, false);
      values.destination = destVal;
    }

    values.message = (msgInput?.value || '').trim();

    // Consent Checkbox
    const consentWrap = consentInput?.closest('.form-consent');
    if (!consentInput?.checked) {
      setFieldError(consentWrap, true, 'Please confirm consent so our counselling team can contact you.');
      valid = false;
    } else {
      setFieldError(consentWrap, false);
    }

    return { valid, values };
  }

  function buildWhatsAppMessage(values) {
    const lines = [
      'Hello EGMS EDUTECH Team,',
      'I would like to request free overseas medical education counselling.',
      '',
      `Student Name: ${values.fullName}`,
      `Mobile Number: ${values.mobile}`,
      `Email: ${values.email}`,
      `Current Qualification: ${values.qualification}`,
      `Preferred Study Destination: ${values.destination}`
    ];

    if (values.message) {
      lines.push(`Message: ${values.message}`);
    }

    lines.push('', `Source Page: ${document.title}`);
    return lines.join('\n');
  }

  function buildWhatsAppUrl(message) {
    const cfg = getConfig();
    const num = String(cfg.whatsappNumber || '919929302832').replace(/[^\d]/g, '');
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  function buildMailtoUrl(values, message) {
    const cfg = getConfig();
    const subject = `MBBS Abroad Counselling Enquiry — ${values.fullName} (${values.destination})`;
    return `mailto:${cfg.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  function renderStatus(statusBox, type, html) {
    if (!statusBox) return;
    statusBox.className = `form-status is-visible form-status--${type}`;
    statusBox.innerHTML = html;
  }

  function attachFormBehavior(form) {
    if (!form || form.dataset.egmsBound === 'true') return;
    form.dataset.egmsBound = 'true';

    const statusBox = form.querySelector('.form-status');
    const submitBtn = form.querySelector('[type="submit"]');
    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : '';

    // Clear error live on input
    form.querySelectorAll('.form-control, input[type="checkbox"]').forEach((el) => {
      const ev = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(ev, () => {
        const wrap = el.closest('.form-field, .form-consent');
        if (wrap?.classList.contains('has-error')) {
          setFieldError(wrap, false);
        }
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (statusBox) {
        statusBox.className = 'form-status';
        statusBox.innerHTML = '';
      }

      const { valid, values } = validateForm(form);
      if (!valid) {
        const firstError = form.querySelector('.has-error .form-control, .has-error input');
        if (firstError) firstError.focus();
        return;
      }

      const cfg = getConfig();
      const message = buildWhatsAppMessage(values);
      const waUrl = buildWhatsAppUrl(message);
      const mailUrl = buildMailtoUrl(values, message);

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Preparing Enquiry...</span>';
      }

      try {
        // Optional configured backend API submission
        if (cfg.apiEndpoint && cfg.apiEndpoint.trim() !== '') {
          const response = await fetch(cfg.apiEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              ...values,
              submittedAt: new Date().toISOString(),
              pageUrl: window.location.href
            })
          });

          if (!response.ok) {
            throw new Error(`Request returned status ${response.status}`);
          }

          renderStatus(
            statusBox,
            'info',
            `<strong>Enquiry received by our server.</strong> Thank you, ${escapeHtml(values.fullName)}. Our Jaipur counselling desk will reach out shortly, or you can also connect immediately on WhatsApp.<div class="form-status__actions"><a class="btn btn--sm btn--burgundy" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp Chat</a></div>`
          );
          form.reset();
          return;
        }

        // Default static-site flow: Open prepared WhatsApp message directly without faking server submission
        const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
        const copyId = `copy-${Math.random().toString(36).slice(2, 8)}`;

        renderStatus(
          statusBox,
          'info',
          `<strong>Your enquiry message is ready for WhatsApp.</strong> ${
            popup
              ? 'We have opened WhatsApp in a new tab with your details addressed to <strong>' + escapeHtml(cfg.phonePrimary) + '</strong>. Please tap <em>Send</em> inside WhatsApp to complete delivery.'
              : 'Your browser blocked the automatic WhatsApp tab. Please click <strong>Continue to WhatsApp</strong> below or send via email to complete your enquiry.'
          }<div class="form-status__actions">
            <a class="btn btn--sm btn--burgundy" href="${waUrl}" target="_blank" rel="noopener noreferrer">Continue to WhatsApp</a>
            <a class="btn btn--sm btn--outline" href="${mailUrl}">Send via Email</a>
            <button type="button" class="btn btn--sm btn--outline" id="${copyId}">Copy Message</button>
          </div>`
        );

        const copyBtn = document.getElementById(copyId);
        if (copyBtn && navigator.clipboard) {
          copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(message).then(() => {
              copyBtn.textContent = 'Copied!';
              setTimeout(() => {
                copyBtn.textContent = 'Copy Message';
              }, 2000);
            });
          });
        }
      } catch (err) {
        renderStatus(
          statusBox,
          'error',
          `<strong>Unable to reach the automated server right now.</strong> Your enquiry has not been lost—you can submit directly to our official WhatsApp (<strong>${escapeHtml(cfg.phonePrimary)}</strong>) or via email below.<div class="form-status__actions">
            <a class="btn btn--sm btn--burgundy" href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
            <a class="btn btn--sm btn--outline" href="${mailUrl}">Send via Email</a>
          </div>`
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildFormMarkup(idPrefix, defaultDestination) {
    const destOptions = [
      'Kazakhstan',
      'Kyrgyzstan',
      'Armenia',
      'Tajikistan',
      'West Indies',
      'Need Guidance Selecting'
    ];

    const optionsHtml = destOptions
      .map((opt) => `<option value="${opt}"${defaultDestination === opt ? ' selected' : ''}>${opt}</option>`)
      .join('');

    return `
      <form class="enquiry-form" id="${idPrefix}-form" novalidate>
        <div class="form-field">
          <input class="form-control" id="${idPrefix}-name" name="fullName" type="text" placeholder=" " autocomplete="name" required>
          <label class="form-label" for="${idPrefix}-name">Student Full Name *</label>
          <span class="form-error"></span>
        </div>

        <div class="form-field">
          <input class="form-control" id="${idPrefix}-mobile" name="mobile" type="tel" inputmode="numeric" placeholder=" " autocomplete="tel" required>
          <label class="form-label" for="${idPrefix}-mobile">Mobile Number (+91) *</label>
          <span class="form-error"></span>
        </div>

        <div class="form-field">
          <input class="form-control" id="${idPrefix}-email" name="email" type="email" placeholder=" " autocomplete="email" required>
          <label class="form-label" for="${idPrefix}-email">Email Address *</label>
          <span class="form-error"></span>
        </div>

        <div class="form-field">
          <select class="form-control" id="${idPrefix}-qual" name="qualification" required>
            <option value="" disabled selected>Select qualification</option>
            <option value="Class 12th (PCB)">Class 12th (PCB)</option>
            <option value="NEET Appeared / Qualified">NEET Appeared / Qualified</option>
            <option value="Graduate / Transfer Inquiry">Graduate / Other Inquiry</option>
            <option value="Parent / Guardian Enquiring">Parent / Guardian Enquiring</option>
          </select>
          <label class="form-label" for="${idPrefix}-qual">Current Qualification *</label>
          <span class="form-error"></span>
        </div>

        <div class="form-field form-field--full">
          <select class="form-control" id="${idPrefix}-dest" name="destination" required>
            <option value="" disabled ${defaultDestination ? '' : 'selected'}>Choose study destination</option>
            ${optionsHtml}
          </select>
          <label class="form-label" for="${idPrefix}-dest">Preferred Study Destination *</label>
          <span class="form-error"></span>
        </div>

        <div class="form-field form-field--full">
          <textarea class="form-control" id="${idPrefix}-msg" name="message" placeholder=" "></textarea>
          <label class="form-label" for="${idPrefix}-msg">Questions or Preferred Counselling Time (Optional)</label>
        </div>

        <div class="form-consent">
          <label class="checkbox-wrap">
            <input type="checkbox" name="consent" required>
            <span>I authorize EGMS EDUTECH Pvt. Ltd. to contact me via phone, WhatsApp, or email regarding overseas medical education counselling and admission guidance.</span>
          </label>
          <span class="form-error"></span>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn--primary btn--lg">
            <span>Submit Enquiry via WhatsApp</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn__arrow"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>

        <div class="form-status" role="status" aria-live="polite"></div>
      </form>
    `;
  }

  window.EGMS_FORMS = {
    attachFormBehavior,
    buildFormMarkup
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.enquiry-form').forEach(attachFormBehavior);
  });
})();
