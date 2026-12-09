const form = document.querySelector('#ride');
const fields = form.elements;
const moroccoDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Casablanca',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
});

function latinDigits(value) {
  return value.trim().replace(/[٠-٩۰-۹]/g, (digit) =>
    String(digit.charCodeAt(0) & 15)
  );
}

function internationalPhone(value, { prefix = '', trunk = '' }) {
  const number = latinDigits(value).replace(/[\s().-]/g, '');
  let international = number;
  if (number.startsWith('00')) {
    international = '+' + number.slice(2);
  } else if (!number.startsWith('+') && prefix) {
    const local = trunk && number.startsWith(trunk) ? number.slice(trunk.length) : number;
    international = prefix + local;
  }
  return /^\+[1-9]\d{6,14}$/.test(international) && /^\+?\d+$/.test(number)
    ? international
    : null;
}

const phonePrefix = form.querySelector('.phone-prefix');
const phoneHelp = form.querySelector('#booking-phone-help');
const countryNames = new Intl.DisplayNames([language], { type: 'region' });
for (const option of fields.country.options) {
  if (!option.value) continue;
  option.textContent = option.dataset.flag + ' ' + countryNames.of(option.value)
    + ' (' + option.dataset.prefix + ')';
}

function updatePhoneCountry() {
  const { flag, prefix } = fields.country.selectedOptions[0].dataset;
  phonePrefix.textContent = prefix ? flag + ' ' + prefix : '+';
  phoneHelp.hidden = Boolean(prefix);
  fields.phone.setCustomValidity('');
}

fields.country.addEventListener('change', updatePhoneCountry);
updatePhoneCountry();

function displayBookingDate(iso) {
  return iso.split('-').reverse().join('/');
}

fields.date.min = moroccoDate.format(new Date());

function bindBookingPicker(input, format) {
  const picker = input.parentElement;
  const output = picker.querySelector('.picker-value');
  const placeholder = output.textContent;
  const update = () => {
    output.textContent = input.value ? format(input.value) : placeholder;
    picker.classList.toggle('has-value', Boolean(input.value));
  };

  input.addEventListener('input', update);
  input.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  input.addEventListener('click', (event) => {
    if (!window.matchMedia('(pointer: fine)').matches || !input.showPicker) return;
    try {
      input.showPicker();
      event.preventDefault();
    } catch {
      // The native input can still open its picker directly.
    }
  });
  update();
}

bindBookingPicker(fields.date, displayBookingDate);
bindBookingPicker(fields.time, (value) => value.slice(0, 5));

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    fields.service.value = link.dataset.service;
    if (link.dataset.destination) fields.destination.value = translate(link.dataset.destination);
  });
});

[fields.pickup, fields.destination, fields.date, fields.time, fields.phone].forEach((input) => {
  input.addEventListener('input', () => input.setCustomValidity(''));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  [fields.pickup, fields.destination].forEach((input) => {
    input.setCustomValidity(input.value.trim() ? '' : translate('Veuillez renseigner ce lieu.'));
  });

  fields.date.setCustomValidity(fields.date.value < moroccoDate.format(new Date())
    ? translate('Choisissez une date à partir d’aujourd’hui.')
    : '');
  const phone = internationalPhone(fields.phone.value, fields.country.selectedOptions[0].dataset);
  fields.phone.setCustomValidity(phone ? '' : translate('Saisissez un numéro de téléphone valide avec son indicatif.'));
  if (!form.reportValidity()) return;

  const message = [
    translate('Bonjour Morocco Chauffeur, je souhaite un devis.'),
    '',
    translate('Service') + ' : ' + translate(fields.service.value),
    translate('Départ') + ' : ' + fields.pickup.value.trim(),
    translate('Destination') + ' : ' + fields.destination.value.trim(),
    translate('Date') + ' : ' + displayBookingDate(fields.date.value) + ' ' + fields.time.value.slice(0, 5) + ' (' + translate('heure au Maroc') + ')',
    translate('Passagers') + ' : ' + fields.passengers.value,
    translate('Téléphone / WhatsApp') + ' : ' + phone
  ].join('\n');
  window.location.assign(whatsappLink(message));
});
