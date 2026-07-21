/**
 * components/Form.js
 * Input Form initialization + validation
 */

const MYANMAR_DIGITS = '၀၁၂၃၄၅၆၇၈၉';

function normalizeDigits(str) {
  return str.replace(/[၀-၉]/g, (ch) => String(MYANMAR_DIGITS.indexOf(ch)));
}

function toDigitNumber(raw) {
  const normalized = normalizeDigits((raw || '').toString().trim());
  return normalized === '' ? NaN : Number(normalized);
}

function toNum(raw) {
  const n = toDigitNumber(raw);
  return Number.isNaN(n) ? null : n;
}

function serializeForm(formEl) {
  const fd = new FormData(formEl);
  return {
    myanmarName: (fd.get('myanmarName') || '').toString().trim(),
    englishName: (fd.get('englishName') || '').toString().trim() || null,
    day: toDigitNumber(fd.get('day')),
    month: toDigitNumber(fd.get('month')),
    year: toDigitNumber(fd.get('year')),
    gender: (fd.get('gender') || '').toString().trim() || null,
    hour: toNum(fd.get('hour')),
    minute: toNum(fd.get('minute')),
    latitude: toNum(fd.get('latitude')),
    longitude: toNum(fd.get('longitude')),
  };
}

export function validateForm(data) {
  const errors = {};
  const currentYear = new Date().getFullYear();

  if (!data.myanmarName || data.myanmarName.trim() === '') {
    errors.myanmarName = 'ကျေးဇူးပြု၍ အမည် ထည့်သွင်းပါ';
  }

  if (!Number.isInteger(data.day) || data.day < 1 || data.day > 31) {
    errors.day = 'မွေးနေ့ရက် မှားယွင်းနေပါသည်';
  }

  if (!Number.isInteger(data.month) || data.month < 1 || data.month > 12) {
    errors.month = 'မွေးလ မှားယွင်းနေပါသည်';
  }

  if (!Number.isInteger(data.year) || data.year < 1900 || data.year > currentYear) {
    errors.year = 'မွေးနှစ် မှားယွင်းနေပါသည်';
  }

  if (!errors.day && !errors.month && !errors.year) {
    const d = new Date(
      `${data.year}-${String(data.month).padStart(2, '0')}-${String(data.day).padStart(2, '0')}T00:00:00Z`,
    );
    if (Number.isNaN(d.getTime()) || d.getUTCDate() !== data.day) {
      errors.date = 'ဤမွေးနေ့ရက်စွဲ မတည်ရှိပါ';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

function showFieldError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(errorId);
  if (field) {
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    if (errorId) field.setAttribute('aria-describedby', errorId);
  }
  if (errorEl) errorEl.textContent = message;
}

function clearFieldErrors() {
  ['myanmar-name', 'dob-day', 'dob-month', 'dob-year'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.classList.remove('error');
      el.removeAttribute('aria-invalid');
    }
  });
  [
    'myanmar-name-error',
    'dob-day-error',
    'dob-month-error',
    'dob-year-error',
    'dob-combo-error',
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function validateField(name, value, formData) {
  const data = { ...formData, [name]: value };
  return validateForm(data);
}

function setupFieldValidation(fieldId, name, formEl) {
  const field = document.getElementById(fieldId);
  if (!field) return;

  field.addEventListener('blur', () => {
    const data = serializeForm(formEl);
    const result = validateField(name, data[name], data);
    const errorId = fieldId + '-error';

    if (name === 'day' || name === 'month' || name === 'year') {
      // Clear only DOB-related errors — leave non-DOB errors (e.g. myanmarName) intact
      ['dob-day', 'dob-month', 'dob-year'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          el.classList.remove('error');
          el.removeAttribute('aria-invalid');
        }
      });
      ['dob-day-error', 'dob-month-error', 'dob-year-error', 'dob-combo-error'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = '';
      });
      const full = serializeForm(formEl);
      const fullResult = validateForm(full);
      if (fullResult.errors.day) showFieldError('dob-day', 'dob-day-error', fullResult.errors.day);
      if (fullResult.errors.month)
        showFieldError('dob-month', 'dob-month-error', fullResult.errors.month);
      if (fullResult.errors.year)
        showFieldError('dob-year', 'dob-year-error', fullResult.errors.year);
      if (fullResult.errors.date) {
        const comboEl = document.getElementById('dob-combo-error');
        if (comboEl) comboEl.textContent = fullResult.errors.date;
      }
      if (fullResult.valid) {
        // Only clear DOB again when valid (non-DOB errors preserved)
        ['dob-day', 'dob-month', 'dob-year'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) {
            el.classList.remove('error');
            el.removeAttribute('aria-invalid');
          }
        });
        ['dob-day-error', 'dob-month-error', 'dob-year-error', 'dob-combo-error'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.textContent = '';
        });
      }
    } else {
      const prev = document.getElementById(errorId);
      if (prev) prev.textContent = '';
      const el = document.getElementById(fieldId);
      if (el) {
        el.classList.remove('error');
        el.removeAttribute('aria-invalid');
      }
      if (!result.valid && result.errors[name]) {
        showFieldError(fieldId, errorId, result.errors[name]);
      }
    }
  });

  field.addEventListener('input', () => {
    const el = document.getElementById(fieldId);
    if (el && el.classList.contains('error')) {
      const data = serializeForm(formEl);
      const result = validateField(name, data[name], data);
      const errorId = fieldId + '-error';
      if (result.valid || !result.errors[name]) {
        el.classList.remove('error');
        el.removeAttribute('aria-invalid');
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.textContent = '';
      }
    }
    // Clear combo error when any DOB field changes
    if (['day', 'month', 'year'].includes(name)) {
      const comboEl = document.getElementById('dob-combo-error');
      if (comboEl) comboEl.textContent = '';
    }
  });
}

export function initForm(formEl, onSubmit) {
  formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFieldErrors();

    const data = serializeForm(formEl);
    const { valid, errors } = validateForm(data);

    if (!valid) {
      if (errors.myanmarName)
        showFieldError('myanmar-name', 'myanmar-name-error', errors.myanmarName);
      if (errors.day) showFieldError('dob-day', 'dob-day-error', errors.day);
      if (errors.month) showFieldError('dob-month', 'dob-month-error', errors.month);
      if (errors.year) showFieldError('dob-year', 'dob-year-error', errors.year);
      if (errors.date) {
        const comboEl = document.getElementById('dob-combo-error');
        if (comboEl) comboEl.textContent = errors.date;
      }
      return;
    }

    onSubmit(data);
  });

  setupFieldValidation('myanmar-name', 'myanmarName', formEl);
  setupFieldValidation('dob-day', 'day', formEl);
  setupFieldValidation('dob-month', 'month', formEl);
  setupFieldValidation('dob-year', 'year', formEl);
}
