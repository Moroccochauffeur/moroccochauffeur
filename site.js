const form = document.querySelector('#ride');
const fields = form.elements;
const isUK = () => fields.market.value === "GB";
const today = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: isUK() ? 'Europe/London' : 'Africa/Casablanca',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(new Date());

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

let previousMarket = fields.market.value;
let previousService = fields.service.value;
const routes = {};
function updateMarket() {
  fields.vehicle.disabled = isUK();
  fields.vehicle.parentElement.hidden = isUK();
  if (previousMarket !== fields.market.value) {
    routes[previousMarket] = [fields.pickup.value, fields.destination.value];
    if (previousMarket === 'MA') previousService = fields.service.value;
    [fields.pickup.value, fields.destination.value] = routes[fields.market.value] || ['', ''];
    previousMarket = fields.market.value;
  }
  for (const option of fields.service.options) {
    option.disabled = option.hidden = (option.value === 'Trajet sur demande') !== isUK();
  }
  fields.service.value = isUK() ? 'Trajet sur demande' : previousService;
  fields.date.min = today();
  for (const f of [fields.pickup, fields.destination, fields.date]) f.setCustomValidity('');
}
form.querySelectorAll('[name=market]').forEach(el => el.addEventListener('change', updateMarket));
document.querySelectorAll('#uk a, [data-service]').forEach(link => link.addEventListener('click', () => {
  const market = link.closest('#uk') ? 'GB' : 'MA';
  if (fields.market.value !== market) { fields.market.value = market; updateMarket(); }
}));
updateMarket();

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

  fields.date.setCustomValidity(fields.date.value < today()
    ? translate('Choisissez une date à partir d’aujourd’hui.')
    : '');
  const phone = internationalPhone(fields.phone.value, fields.country.selectedOptions[0].dataset);
  fields.phone.setCustomValidity(phone ? '' : translate('Saisissez un numéro de téléphone valide avec son indicatif.'));
  if (!form.reportValidity()) return;

  const message = [
    translate('Bonjour Morocco UK Travel, je souhaite un devis.'),
    '',
    translate('Pays du trajet') + ' : ' + translate(isUK() ? 'Royaume-Uni' : 'Maroc'),
    translate('Service') + ' : ' + translate(fields.service.value),
    translate('Départ') + ' : ' + fields.pickup.value.trim(),
    translate('Destination') + ' : ' + fields.destination.value.trim(),
    translate('Date') + ' : ' + displayBookingDate(fields.date.value) + ' ' + fields.time.value.slice(0, 5) + ' (' + translate(isUK() ? 'heure britannique' : 'heure au Maroc') + ')',
    ...(!isUK() && fields.vehicle.value ? [translate('Véhicule souhaité') + ' : ' + fields.vehicle.selectedOptions[0].textContent] : []),
    translate('Passagers') + ' : ' + fields.passengers.value,
    translate('Téléphone / WhatsApp') + ' : ' + phone
  ].join('\n');
  window.location.assign(whatsappLink(message));
});

document.querySelectorAll('[data-car]').forEach(link => {
  link.addEventListener('click', () => {
    if (isUK()) { fields.market.value = 'MA'; updateMarket(); }
    fields.vehicle.value = link.dataset.car;
  });
});

(() => {
  const root = document.getElementById('fleet');
  const el = selector => root.querySelector(selector);
  const stage = el('.motor-stage'), book = el('[data-car]');
  const cars = [...fields.vehicle.options].filter(option => option.value);
  const names = cars.map(option => option.textContent);
  let index = 0;
  const slides = cars.map((link,i) => {
    const id = link.value;
    const ford = id === 'tourneo';
    const img = ford ? el('#ford-photo') : new Image();
    img.loading = 'eager';
    img.draggable = false;
    img.alt = names[i];
    if (ford) {
      const fallback = () => {
        img.onerror = null;
        img.src = 'van.jpg';
      };
      img.onerror = fallback;
      if (img.complete && !img.naturalWidth) fallback();
    } else {
      img.src = id + '.jpg?v=studio8';
    }
    img.className = 'motor-photo';
    img.onclick = () => show(i);
    stage.append(img);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label',names[i]);
    dot.onclick = () => show(i);
    el('.motor-dots').append(dot);
    return {img,dot};
  });
  const profiles = {
    octavia: ['Classe Confort','Jusqu’à 3 passagers','Transferts aéroport','Trajets inter-villes'],
    eclass: ['Classe Affaires','Jusqu’à 3 passagers','Chauffeur privé','Déplacements professionnels'],
    kodiaq: ['SUV Premium','Jusqu’à 6 passagers','Voyages en famille','Excursions privées'],
    tourneo: ['Van Affaires','Jusqu’à 8 passagers','Transferts de groupe','Transferts aéroport'],
    bus: ['Minibus','Jusqu’à 20 passagers','Circuits sur mesure','Transferts de groupe']
  };
  function show(i) {
    index = (i + cars.length) % cars.length;
    slides.forEach(({img,dot},n) => {
      const offset = (n - index + 7) % 5 - 2;
      img.dataset.offset = offset;
      img.setAttribute('aria-hidden',String(offset !== 0));
      dot.setAttribute('aria-current',String(offset === 0));
    });
    const active = cars[index];
    const [category,seats,one,two] = profiles[active.value].map(translate);
    el('#model').textContent = category;
    el('#seats').textContent = seats;
    el('#vehicle-name').textContent = names[index];
    el('#feature-one').textContent = one;
    el('#feature-two').textContent = two;
    book.dataset.car = active.value;
    book.querySelector('span').textContent = language === 'en' ? 'Book the' : translate('Réserver');
    book.querySelector('bdi').textContent = category;
    if (language === 'de') {
      book.querySelector('span').textContent = category;
      book.querySelector('bdi').textContent = 'buchen';
    }
  }
  el('.left').onclick = () => show(index-1);
  el('.right').onclick = () => show(index+1);
  root.addEventListener('keydown',e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(index+(e.key==='ArrowLeft'?-1:1));
    if(e.target.closest('.motor-dots')) slides[index].dot.focus();
  });
  let start, swiped = false;
  stage.onpointerdown = e => {
    swiped = false;
    if (!e.isPrimary || e.target.closest('button')) return;
    start = e;
    e.target.setPointerCapture(e.pointerId);
  };
  stage.onpointercancel = () => {start=null;};
  stage.onpointerup = e => {
    if (!start || start.pointerId!==e.pointerId) return;
    const dx = e.clientX-start.clientX, dy=e.clientY-start.clientY;
    start = null;
    if(Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy)){
      swiped=true;
      show(index+(dx<0?1:-1));
    }
  };
  stage.addEventListener('click',e=>{
    if(swiped && e.detail){e.stopPropagation();swiped=false;}
  },true);
  fields.vehicle.addEventListener('change',()=>{
    const i=cars.findIndex(link=>link.value===fields.vehicle.value);
    if(i>=0)show(i);
  });
  show(0);
})();

(function mobileServices(){
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const grid = document.querySelector('#services .service-grid');
  const mobile = window.matchMedia('(max-width:720px)');
  const panel = document.createElement('dialog');
  panel.className = 'service-sheet';
  panel.setAttribute('aria-labelledby','service-title');
  panel.innerHTML = '<button type="button" class="sheet-close" autofocus>×</button><img alt=""><h3 id="service-title"></h3><p></p><a class="button gold" href="#reservation"></a>';
  const close = panel.querySelector('button');
  const quote = panel.querySelector('a');
  close.setAttribute('aria-label',translate('Fermer'));
  close.onclick = () => panel.close();
  panel.onclick = e => {
    if (e.target === panel && e.clientY < panel.getBoundingClientRect().top) panel.close();
  };
  grid.append(panel);
  grid.querySelectorAll('article').forEach(card=>{
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'service-tile';
    trigger.setAttribute('aria-haspopup','dialog');
    const title = card.querySelector('h3').textContent;
    const link = card.querySelector('a');
    trigger.textContent = title;
    trigger.append(link.querySelector('svg').cloneNode(true));
    trigger.onclick = () => {
      panel.querySelector('img').src = card.querySelector('img').src;
      panel.querySelector('h3').textContent = title;
      panel.querySelector('p').textContent = card.querySelector('p').textContent;
      quote.innerHTML = link.innerHTML;
      quote.onclick = event => {
        event.preventDefault();
        panel.close();
        link.click();
      };
      panel.showModal();
    };
    card.append(trigger);
  });
  grid.classList.add('mobile-ready');
  mobile.addEventListener('change',()=>{if (!mobile.matches && panel.open) panel.close();});
})();

(() => {
  const panel = document.querySelector('.trip-panel');
  const quote = panel.querySelector('a');
  let last = '';
  document.querySelectorAll('.place').forEach(tile => {
    tile.setAttribute('aria-haspopup','dialog');
    tile.addEventListener('click',event => {
      event.preventDefault();
      quote.dataset.destination = tile.dataset.place;
      if (!panel.showModal) return quote.click();
      panel.querySelector('img').src = tile.querySelector('img').src;
      panel.querySelector('h3').textContent = translate(tile.dataset.place);
      panel.querySelector('.story').textContent = translate(tile.dataset.story);
      panel.querySelector('.stops').textContent = translate(tile.dataset.stops);
      panel.showModal();
      panel.scrollTop = 0;
    });
  });
  quote.addEventListener('click',()=>{
    last = fields.destination.value;
    fields.destination.setCustomValidity('');
    if(panel.open) panel.close();
  });
  document.querySelector('.other-trip a').addEventListener('click',()=>{
    if(fields.destination.value === last) fields.destination.value = '';
    fields.destination.setCustomValidity('');
  });
  panel.querySelector('button').onclick = () => panel.close();
  panel.addEventListener('click',e=>{
    if(e.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) panel.close();
  });
})();

// Keep one answer open in browsers without native details grouping.
const faqItems = document.querySelectorAll('#faq details');
faqItems.forEach(item => item.addEventListener('toggle', () => {
  if (item.open) faqItems.forEach(other => {
    if (other !== item && other.open) other.open = false;
  });
}));

(() => {
  const track = document.getElementById('review-track');
  const cards = Array.from(track.children);
  const controls = document.querySelector('.review-controls');
  const centre = el => el.getBoundingClientRect().left + el.clientWidth / 2;
  const current = () => {
    const x = centre(track);
    const distance = cards.map(card => Math.abs(centre(card) - x));
    return distance.indexOf(Math.min(...distance));
  };
  controls.querySelectorAll('button').forEach((btn, i) => btn.addEventListener('click', () => {
    const next = cards[(current() + (i ? 1 : -1) + cards.length) % cards.length];
    track.scrollBy({left: centre(next) - centre(track), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }));
  const counter = controls.querySelector('output');
  track.addEventListener('scroll', () => {
    const value = (current()+1) + ' / ' + cards.length;
    if (counter.value !== value) counter.value = value;
  }, {passive:true});
})();
