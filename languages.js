const languageCodes = ['fr', 'en', 'es', 'ar', 'de'];
const requestedLanguage = new URLSearchParams(location.search).get('lang');
const language = languageCodes.includes(requestedLanguage) ? requestedLanguage : 'fr';
const languageIndex = languageCodes.indexOf(language) - 1;

const translationRows = `
Téléphone / WhatsApp | Phone / WhatsApp | Teléfono / WhatsApp | الهاتف / واتساب | Telefon / WhatsApp
Indicatif du pays | Country calling code | Prefijo del país | رمز الاتصال الدولي | Ländervorwahl
Votre numéro | Your phone number | Tu número de teléfono | رقم هاتفك | Ihre Telefonnummer
Autre pays | Other country | Otro país | بلد آخر | Anderes Land
Saisissez le numéro complet avec son indicatif, par exemple +212 612 345 678. | Enter your full number with the country code, for example +212 612 345 678. | Introduce el número completo con el prefijo, por ejemplo +212 612 345 678. | أدخل الرقم الكامل مع رمز البلد، مثل +212 612 345 678. | Geben Sie die vollständige Nummer mit Ländervorwahl ein, zum Beispiel +212 612 345 678.
Saisissez un numéro de téléphone valide avec son indicatif. | Enter a valid phone number with its country code. | Introduce un número válido con el prefijo de tu país. | أدخل رقم هاتف صالحًا مع رمز البلد. | Geben Sie eine gültige Telefonnummer mit Ländervorwahl ein.
JJ/MM/AAAA | DD/MM/YYYY | DD/MM/AAAA | DD/MM/YYYY | TT/MM/JJJJ
Choisissez une date à partir d’aujourd’hui. | Choose today or a future date. | Elige la fecha de hoy o una posterior. | اختر تاريخ اليوم أو تاريخًا لاحقًا. | Wählen Sie das heutige Datum oder ein zukünftiges Datum.
Découvrez-nous sur Instagram | Get to know us on Instagram | Conócenos en Instagram | تعرّف علينا على إنستغرام | Lernen Sie uns auf Instagram kennen
Envie de mieux nous connaître ? Découvrez nos services en vidéo et voyez comment nous accueillons et accompagnons nos clients au quotidien. | Want to get to know us better? See our services in action and how we welcome and look after our clients. | ¿Quieres conocernos mejor? Descubre nuestros servicios en vídeo y mira cómo recibimos y acompañamos a nuestros clientes. | هل تودّ التعرّف علينا أكثر؟ شاهد خدماتنا في مقاطع الفيديو وتعرّف على طريقة استقبالنا ومرافقتنا لعملائنا. | Möchten Sie uns besser kennenlernen? Sehen Sie unsere Leistungen im Video und erfahren Sie, wie wir unsere Fahrgäste empfangen und begleiten.
Voir le profil Instagram | View our Instagram profile | Ver el perfil de Instagram | شاهد صفحتنا على إنستغرام | Instagram-Profil ansehen
Ouvrir le menu | Open menu | Abrir menú | فتح القائمة | Menü öffnen
Navigation principale | Main navigation | Navegación principal | القائمة الرئيسية | Hauptnavigation
Services | Services | Servicios | الخدمات | Leistungen
Tarifs | Rates | Tarifas | الأسعار | Preise
Excursions | Tours | Excursiones | الجولات | Ausflüge
Service de chauffeur privé — Disponible 24/7 | Private chauffeur service — Available 24/7 | Servicio de chófer privado — Disponible 24/7 | خدمة سائق خاص — متاحة على مدار الساعة | Privater Chauffeurservice — Rund um die Uhr verfügbar
Morocco Chauffeur | Morocco Chauffeur | Morocco Chauffeur | Morocco Chauffeur | Morocco Chauffeur
Morocco Chauffeur — Chauffeur privé au Maroc | Morocco Chauffeur — Private driver in Morocco | Morocco Chauffeur — Chófer privado en Marruecos | Morocco Chauffeur — سائق خاص في المغرب | Morocco Chauffeur — Privatchauffeur in Marokko
Morocco Chauffeur, chauffeur privé à Rabat. Transferts aéroport, trajets inter-villes et excursions au Maroc. Demandez votre devis par WhatsApp. | Morocco Chauffeur, private driver in Rabat. Airport and intercity transfers and excursions in Morocco. Request a quote on WhatsApp. | Morocco Chauffeur, chófer privado en Rabat. Traslados de aeropuerto, viajes entre ciudades y excursiones en Marruecos. Pide presupuesto por WhatsApp. | Morocco Chauffeur، سائق خاص في الرباط. تنقلات من وإلى المطارات، ورحلات بين المدن وجولات في المغرب. اطلب عرض سعر عبر واتساب. | Morocco Chauffeur, Privatchauffeur in Rabat. Flughafentransfers, Fahrten zwischen Städten und Ausflüge in Marokko. Angebot per WhatsApp anfragen.
Morocco Chauffeur, accueil | Morocco Chauffeur, home | Morocco Chauffeur, inicio | Morocco Chauffeur، الصفحة الرئيسية | Morocco Chauffeur, Startseite
Choisir la langue | Choose language | Elegir idioma | اختر اللغة | Sprache wählen
Réserver sur WhatsApp | Book on WhatsApp | Reservar por WhatsApp | احجز عبر واتساب | Per WhatsApp buchen
Bonjour Morocco Chauffeur, je souhaite réserver un trajet. | Hello Morocco Chauffeur, I’d like to book a ride. | Hola, Morocco Chauffeur. Quiero reservar un trayecto. | مرحبًا Morocco Chauffeur، أود حجز رحلة. | Hallo Morocco Chauffeur, ich möchte eine Fahrt buchen.
Le Maroc, | Morocco, | Marruecos, | المغرب، | Marokko,
à votre rythme. | at your pace. | a tu ritmo. | على راحتك. | in Ihrem Tempo.
Transferts aéroport, trajets inter-villes et excursions privées au départ de Rabat et partout au Maroc. | Airport transfers, intercity rides and private excursions from Rabat and across Morocco. | Traslados de aeropuerto, viajes entre ciudades y excursiones privadas desde Rabat y por todo Marruecos. | تنقلات من وإلى المطارات، ورحلات بين المدن، وجولات خاصة من الرباط وفي جميع أنحاء المغرب. | Flughafentransfers, Fahrten zwischen Städten und private Ausflüge ab Rabat und in ganz Marokko.
Demander un devis | Request a quote | Pedir presupuesto | اطلب عرض سعر | Angebot anfragen
Votre trajet | Your ride | Tu trayecto | رحلتك | Ihre Fahrt
Recevez un devis et confirmez votre réservation sur WhatsApp. | Get a quote and confirm your booking on WhatsApp. | Recibe un presupuesto y confirma tu reserva por WhatsApp. | احصل على عرض سعر وأكّد حجزك عبر واتساب. | Erhalten Sie ein Angebot und bestätigen Sie Ihre Buchung per WhatsApp.
Service | Service | Servicio | الخدمة | Leistung
Transfert aéroport | Airport transfer | Traslado de aeropuerto | تنقل من أو إلى المطار | Flughafentransfer
Trajet inter-villes | Intercity ride | Viaje entre ciudades | رحلة بين المدن | Fahrt zwischen Städten
Chauffeur à la demande | Chauffeur on demand | Chófer a disposición | سائق عند الطلب | Chauffeur auf Anfrage
Excursion privée | Private excursion | Excursión privada | جولة خاصة | Privater Ausflug
Départ | Pickup | Recogida | مكان الانطلاق | Abholung
Destination | Destination | Destino | الوجهة | Ziel
Date | Date | Fecha | التاريخ | Datum
Heure locale | Local time | Hora local | التوقيت المحلي | Ortszeit
Passagers | Passengers | Pasajeros | عدد الركاب | Fahrgäste
Aéroport, hôtel ou adresse | Airport, hotel or address | Aeropuerto, hotel o dirección | المطار أو الفندق أو العنوان | Flughafen, Hotel oder Adresse
Ville, hôtel ou adresse | City, hotel or address | Ciudad, hotel o dirección | المدينة أو الفندق أو العنوان | Stadt, Hotel oder Adresse
Le prix et la disponibilité sont confirmés par notre équipe. | Our team will confirm the price and availability. | Nuestro equipo confirmará el precio y la disponibilidad. | يؤكّد فريقنا السعر والتوافر. | Unser Team bestätigt Preis und Verfügbarkeit.
Demander une réservation | Request a reservation | Solicitar una reserva | اطلب حجزًا | Buchung anfragen
NOS SERVICES | OUR SERVICES | NUESTROS SERVICIOS | خدماتنا | UNSERE LEISTUNGEN
Un chauffeur pour chaque trajet | A driver for every ride | Un chófer para cada viaje | سائق لكل رحلة | Ein Chauffeur für jede Fahrt
Prise en charge de voyageurs à l’aéroport | Travelers being picked up at the airport | Recogida de viajeros en el aeropuerto | استقبال مسافرين في المطار | Abholung von Reisenden am Flughafen
Transferts aéroport | Airport transfers | Traslados de aeropuerto | تنقلات المطار | Flughafentransfers
Prise en charge à l’aéroport, à votre hôtel ou à votre adresse. Rabat, Casablanca, Marrakech, Fès et Tanger. | Pickup at the airport, your hotel or your address in Rabat, Casablanca, Marrakech, Fez and Tangier. | Recogida en el aeropuerto, en tu hotel o en tu dirección en Rabat, Casablanca, Marrakech, Fez y Tánger. | الاستقبال في المطار أو الفندق أو عنوانك في الرباط والدار البيضاء ومراكش وفاس وطنجة. | Abholung am Flughafen, am Hotel oder an Ihrer Adresse in Rabat, Casablanca, Marrakesch, Fès und Tanger.
Réserver un transfert | Book a transfer | Reservar un traslado | احجز تنقلًا | Transfer buchen
Véhicule avec chauffeur sur la route | Chauffeured vehicle on the road | Vehículo con chófer en carretera | سيارة مع سائق على الطريق | Fahrzeug mit Chauffeur unterwegs
Trajets inter-villes | Intercity rides | Viajes entre ciudades | رحلات بين المدن | Fahrten zwischen Städten
Voyagez de porte à porte entre les villes du Maroc, à l’heure de votre choix. | Travel door to door between Moroccan cities at a time that suits you. | Viaja de puerta a puerta entre ciudades de Marruecos a la hora que elijas. | تنقّل من الباب إلى الباب بين مدن المغرب في الوقت الذي تختاره. | Reisen Sie zur gewünschten Uhrzeit von Tür zu Tür zwischen marokkanischen Städten.
Choisir un trajet | Choose a ride | Elegir un trayecto | اختر رحلة | Fahrt auswählen
Chauffeur et voiture devant un hôtel | Chauffeur and car outside a hotel | Chófer y coche frente a un hotel | سائق وسيارة أمام فندق | Chauffeur und Auto vor einem Hotel
Un véhicule avec chauffeur à l’heure ou à la journée, pour vos rendez-vous et déplacements. | A vehicle and driver by the hour or day for appointments and other trips. | Vehículo con chófer por horas o por días para tus citas y desplazamientos. | سيارة مع سائق بالساعة أو باليوم لمواعيدك وتنقلاتك. | Ein Fahrzeug mit Chauffeur stunden- oder tageweise für Ihre Termine und Fahrten.
Demander une mise à disposition | Request a chauffeur | Solicitar un chófer | اطلب سائقًا خاصًا | Chauffeur anfragen
TRANSFERTS AÉROPORT | AIRPORT TRANSFERS | TRASLADOS DE AEROPUERTO | تنقلات المطار | FLUGHAFENTRANSFERS
Les tarifs | Prices | Precios | الأسعار | Preise
par trajet | per ride | por trayecto | لكل رحلة | pro Fahrt
Tarifs indicatifs en dirhams, à confirmer lors de la réservation. | Estimated prices in Moroccan dirhams, confirmed at booking. | Precios orientativos en dírhams marroquíes, a confirmar al reservar. | أسعار تقديرية بالدرهم المغربي تُؤكَّد عند الحجز. | Richtpreise in marokkanischen Dirham, Bestätigung bei der Buchung.
Trajet aller simple | One-way ride | Trayecto de ida | رحلة ذهاب فقط | Einfache Fahrt
Tarif | Price | Precio | السعر | Preis
Aéroport Rabat-Salé ⇄ Rabat | Rabat–Salé Airport ⇄ Rabat | Aeropuerto de Rabat-Salé ⇄ Rabat | مطار الرباط سلا ⇄ الرباط | Flughafen Rabat-Salé ⇄ Rabat
Aéroport Rabat-Salé ⇄ Casablanca | Rabat–Salé Airport ⇄ Casablanca | Aeropuerto de Rabat-Salé ⇄ Casablanca | مطار الرباط سلا ⇄ الدار البيضاء | Flughafen Rabat-Salé ⇄ Casablanca
Aéroport Mohammed V ⇄ Rabat | Mohammed V Airport ⇄ Rabat | Aeropuerto Mohammed V ⇄ Rabat | مطار محمد الخامس ⇄ الرباط | Flughafen Mohammed V ⇄ Rabat
Aéroport Mohammed V ⇄ Casablanca | Mohammed V Airport ⇄ Casablanca | Aeropuerto Mohammed V ⇄ Casablanca | مطار محمد الخامس ⇄ الدار البيضاء | Flughafen Mohammed V ⇄ Casablanca
Aéroport Marrakech-Ménara ⇄ Marrakech | Marrakech Menara Airport ⇄ Marrakech | Aeropuerto de Marrakech-Menara ⇄ Marrakech | مطار مراكش المنارة ⇄ مراكش | Flughafen Marrakesch-Menara ⇄ Marrakesch
Aéroport Marrakech-Ménara ⇄ Agafay | Marrakech Menara Airport ⇄ Agafay | Aeropuerto de Marrakech-Menara ⇄ Agafay | مطار مراكش المنارة ⇄ أكفاي | Flughafen Marrakesch-Menara ⇄ Agafay
Aéroport Fès-Saïss ⇄ Fès | Fez–Saïss Airport ⇄ Fez | Aeropuerto de Fez-Saïss ⇄ Fez | مطار فاس سايس ⇄ فاس | Flughafen Fès-Saïss ⇄ Fès
Aéroport Tanger-Ibn Battouta ⇄ Tanger | Tangier Ibn Battouta Airport ⇄ Tangier | Aeropuerto de Tánger-Ibn Battuta ⇄ Tánger | مطار طنجة ابن بطوطة ⇄ طنجة | Flughafen Tanger-Ibn Battouta ⇄ Tanger
EXCURSIONS PRIVÉES | PRIVATE EXCURSIONS | EXCURSIONES PRIVADAS | جولات خاصة | PRIVATE AUSFLÜGE
Découvrez le Maroc | Discover Morocco | Descubre Marruecos | اكتشف المغرب | Entdecken Sie Marokko
Véhicule privé avec chauffeur et départ depuis votre hôtel. Tarifs indicatifs pour un véhicule jusqu’à 4 passagers. | Private vehicle with a driver and pickup at your hotel. Estimated prices for a vehicle seating up to 4 passengers. | Vehículo privado con chófer y recogida en tu hotel. Precios orientativos para un vehículo de hasta 4 pasajeros. | سيارة خاصة مع سائق وانطلاق من فندقك. أسعار تقديرية لسيارة تتسع لأربعة ركاب كحد أقصى. | Privates Fahrzeug mit Chauffeur und Abholung am Hotel. Richtpreise für ein Fahrzeug mit bis zu vier Fahrgästen.
Montage de Rabat, Chefchaouen et Agafay | Video of Rabat, Chefchaouen and Agafay | Vídeo de Rabat, Chefchaouen y Agafay | فيديو عن الرباط وشفشاون وأكفاي | Video über Rabat, Chefchaouen und Agafay
Voir le montage vidéo | Watch the video | Ver el vídeo | شاهد الفيديو | Video ansehen
Rabat, Chefchaouen et Agafay en 12 secondes. | Rabat, Chefchaouen and Agafay in 12 seconds. | Rabat, Chefchaouen y Agafay en 12 segundos. | الرباط وشفشاون وأكفاي في 12 ثانية. | Rabat, Chefchaouen und Agafay in 12 Sekunden.
Rabat | Rabat | Rabat | الرباط | Rabat
Chefchaouen | Chefchaouen | Chefchaouen | شفشاون | Chefchaouen
Désert d’Agafay | Agafay Desert | Desierto de Agafay | صحراء أكفاي | Agafay-Wüste
Vallée de l’Ourika | Ourika Valley | Valle de Ourika | وادي أوريكا | Ourika-Tal
Tanger | Tangier | Tánger | طنجة | Tanger
Fès | Fez | Fez | فاس | Fès
Cascades d’Ouzoud | Ouzoud Falls | Cascadas de Ouzoud | شلالات أوزود | Ouzoud-Wasserfälle
Essaouira | Essaouira | Esauira | الصويرة | Essaouira
Dès | From | Desde | ابتداءً من | Ab
Choisir cette excursion | Choose this excursion | Elegir esta excursión | اختر هذه الجولة | Diesen Ausflug auswählen
INFORMATIONS PRATIQUES | TRAVEL INFORMATION | INFORMACIÓN PRÁCTICA | معلومات مفيدة | PRAKTISCHE INFORMATIONEN
Avant le départ | Before you go | Antes de salir | قبل الانطلاق | Vor der Abfahrt
Comment confirmer ma réservation ? | How do I confirm my booking? | ¿Cómo confirmo mi reserva? | كيف أؤكّد حجزي؟ | Wie bestätige ich meine Buchung?
Envoyez votre demande par WhatsApp. Nous vous répondons avec le prix et la disponibilité, puis nous convenons du point de rendez-vous. | Send your request on WhatsApp. We’ll reply with the price and availability, then agree on a meeting point. | Envíanos tu solicitud por WhatsApp. Te confirmaremos el precio y la disponibilidad y acordaremos el punto de encuentro. | أرسل طلبك عبر واتساب. سنخبرك بالسعر والتوافر ثم نتفق على نقطة اللقاء. | Senden Sie Ihre Anfrage per WhatsApp. Wir teilen Ihnen Preis und Verfügbarkeit mit und vereinbaren mit Ihnen einen Treffpunkt.
Où le chauffeur me retrouve-t-il ? | Where will the driver meet me? | ¿Dónde me recoge el chófer? | أين يقابلني السائق؟ | Wo trifft mich der Chauffeur?
Indiquez votre numéro de vol ou l’adresse de votre hôtel lors de l’échange. Le point de rencontre est fixé avec vous avant le trajet. | Share your flight number or hotel address. We’ll agree on the meeting point before your ride. | Indica tu número de vuelo o la dirección de tu hotel. Acordaremos el punto de encuentro antes del viaje. | شارك معنا رقم رحلتك الجوية أو عنوان فندقك. سنتفق معك على نقطة اللقاء قبل الانطلاق. | Teilen Sie uns Ihre Flugnummer oder Hoteladresse mit. Wir vereinbaren den Treffpunkt vor der Fahrt mit Ihnen.
Puis-je prévoir plusieurs arrêts ou un aller-retour ? | Can I book multiple stops or a round trip? | ¿Puedo reservar varias paradas o un viaje de ida y vuelta? | هل يمكنني طلب عدة توقفات أو رحلة ذهاب وإياب؟ | Kann ich mehrere Stopps oder eine Hin- und Rückfahrt buchen?
Oui. Précisez votre itinéraire, les arrêts souhaités et l’heure de retour dans votre message WhatsApp pour obtenir un devis adapté. | Yes. Include your itinerary, preferred stops and return time in your WhatsApp request for a tailored quote. | Sí. Indica tu itinerario, las paradas que quieras y la hora de vuelta en WhatsApp para recibir un presupuesto personalizado. | نعم. أرسل مسار الرحلة والتوقفات المطلوبة ووقت العودة عبر واتساب لتحصل على عرض سعر مناسب. | Ja. Nennen Sie uns per WhatsApp Ihre Route, die gewünschten Stopps und die Rückfahrzeit, damit wir Ihnen ein passendes Angebot machen können.
Chauffeur privé basé à Rabat, Maroc | Private driver based in Rabat, Morocco | Chófer privado en Rabat, Marruecos | سائق خاص مقره الرباط، المغرب | Privatchauffeur mit Sitz in Rabat, Marokko
Veuillez renseigner ce lieu. | Please enter this location. | Indica este lugar. | يرجى إدخال هذا المكان. | Bitte geben Sie diesen Ort ein.
Bonjour Morocco Chauffeur, je souhaite un devis. | Hello Morocco Chauffeur, I’d like a quote. | Hola, Morocco Chauffeur. Quiero pedir presupuesto. | مرحبًا Morocco Chauffeur، أود الحصول على عرض سعر. | Hallo Morocco Chauffeur, ich möchte ein Angebot anfragen.
heure au Maroc | Morocco local time | hora de Marruecos | بتوقيت المغرب | marokkanische Ortszeit
`;

const translations = new Map(translationRows.trim().split('\n').map((row) => {
  const [original, ...localized] = row.split(' | ');
  return [original, localized];
}));

function translate(text) {
  return translations.get(text)?.[languageIndex] ?? text;
}

function whatsappLink(message) {
  return 'https://wa.me/212775107098?text=' + encodeURIComponent(message);
}

const languageMenu = document.querySelector('.language-menu');
const activeLanguage = languageMenu.querySelector(`[hreflang="${language}"]`);
activeLanguage.setAttribute('aria-current', 'true');
languageMenu.querySelector('.language-code').textContent = language.toUpperCase();
languageMenu.querySelector('summary .language-flag').textContent =
  activeLanguage.querySelector('.language-flag').textContent;

const sectionMenu = document.querySelector('.section-menu');
for (const menu of [languageMenu, sectionMenu]) {
  const trigger = menu.querySelector('summary');
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      menu.open = false;
      trigger.focus();
    }
  });
}

sectionMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    sectionMenu.open = false;
  });
});

if (language !== 'fr') {
  document.documentElement.lang = language;
  if (language === 'ar') document.documentElement.dir = 'rtl';

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.data.trim();
    if (!original || node.parentElement.closest('.language-menu')) continue;
    const localized = original.startsWith('Dès ')
      ? translate('Dès') + original.slice(3)
      : translate(original);
    if (localized !== original) node.data = node.data.replace(original, () => localized);
  }

  document.title = translate(document.title);
  for (const attribute of ['aria-label', 'placeholder', 'alt']) {
    document.querySelectorAll(`[${attribute}]`).forEach((element) => {
      element.setAttribute(attribute, translate(element.getAttribute(attribute)));
    });
  }
  const description = document.querySelector('meta[name="description"]');
  description.content = translate(description.content);
  document.querySelector('.floating-whatsapp').href =
    whatsappLink(translate('Bonjour Morocco Chauffeur, je souhaite réserver un trajet.'));
}
