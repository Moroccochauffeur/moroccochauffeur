const languageCodes = ['fr', 'en', 'es', 'ar', 'de'];
const requestedLanguage = new URLSearchParams(location.search).get('lang');
const language = languageCodes.includes(requestedLanguage) ? requestedLanguage : 'en';
const languageIndex = languageCodes.indexOf(language) - 1;

const translationRows = `
AVIS GOOGLE | GOOGLE REVIEWS | RESEÑAS DE GOOGLE | تقييمات Google | GOOGLE-BEWERTUNGEN
Ce que disent nos clients | What Our Clients Say | Lo que dicen nuestros clientes | آراء عملائنا | Das sagen unsere Gäste
33 avis | 33 reviews | 33 reseñas | 33 تقييماً | 33 Bewertungen
Avis de la fiche « Morocco chauffeur » au 18 décembre 2026 | From the “Morocco chauffeur” listing as of 18 December 2026 | Reseñas de la ficha «Morocco chauffeur» a 18 de diciembre de 2026 | تقييمات من صفحة «Morocco chauffeur» بتاريخ 18 ديسمبر 2026 | Bewertungen aus dem Profil „Morocco chauffeur“ vom 18. Dezember 2026
Voir tous les avis sur Google | View All Google Reviews | Ver todas las reseñas en Google | عرض كل الآراء على Google | Alle Bewertungen auf Google ansehen
Avis précédent | Previous review | Reseña anterior | التقييم السابق | Vorherige Bewertung
Avis suivant | Next review | Siguiente reseña | التقييم التالي | Nächste Bewertung
Politique de confidentialité | Privacy Policy | Política de privacidad | سياسة الخصوصية | Datenschutzerklärung
Conditions générales | Terms & Conditions | Términos y condiciones | الشروط والأحكام | Geschäftsbedingungen
Explorez le Maroc | Explore Morocco | Explora Marruecos | اكتشف المغرب | Marokko entdecken
Des ruelles de Marrakech aux dunes du Sahara, composez votre itinéraire avec un chauffeur privé. | From the lanes of Marrakech to the dunes of the Sahara, explore Morocco at your own pace with a private chauffeur. | Desde las callejuelas de Marrakech hasta las dunas del Sáhara, recorre Marruecos a tu ritmo con un chófer privado. | من أزقة مراكش إلى كثبان الصحراء، اكتشف المغرب على إيقاعك مع سائق خاص. | Von den Gassen Marrakeschs bis zu den Dünen der Sahara entdecken Sie Marokko mit privatem Fahrer in Ihrem eigenen Tempo.
Une autre destination en tête ? | Have another destination in mind? | ¿Tienes otro destino en mente? | عندك وجهة أخرى في بالك؟ | Ein anderes Ziel im Sinn?
Nous organisons vos trajets privés partout au Maroc. | We organise private journeys across Morocco. | Organizamos viajes privados por todo Marruecos. | ننظم رحلات خاصة في جميع أنحاء المغرب. | Wir organisieren private Fahrten in ganz Marokko.
Planifier mon voyage | Plan Your Journey | Planificar mi viaje | خطّط لرحلتك | Reise planen
Étapes suggérées | Suggested stops | Paradas sugeridas | محطات مقترحة | Empfohlene Stopps
Véhicule privé | Private vehicle | Vehículo privado | سيارة خاصة | Privates Fahrzeug
Chauffeur professionnel | Professional chauffeur | Chófer profesional | سائق محترف | Professioneller Fahrer
Départ et retour à l’hôtel | Hotel pick-up and drop-off | Recogida y regreso al hotel | الاستقبال والتوصيل إلى الفندق | Abholung und Rückfahrt zum Hotel
Marrakech | Marrakech | Marrakech | مراكش | Marrakesch
Casablanca | Casablanca | Casablanca | الدار البيضاء | Casablanca
Merzouga | Merzouga | Merzouga | مرزوكة | Merzouga
Agadir | Agadir | Agadir | أكادير | Agadir
Flânez dans les souks avant de retrouver la place Jemaa el-Fna au coucher du soleil. | Wander through the souks, then watch the evening unfold in Jemaa el-Fna. | Pasea por los zocos y disfruta del atardecer en Jemaa el-Fna. | تجوّل في الأسواق ثم استمتع بأجواء ساحة جامع الفنا عند الغروب. | Schlendern Sie durch die Souks und erleben Sie den Abend auf dem Djemaa el-Fna.
Koutoubia · Palais de la Bahia · Jemaa el-Fna | Koutoubia · Bahia Palace · Jemaa el-Fna | Koutoubia · Palacio de la Bahía · Jemaa el-Fna | الكتبية · قصر الباهية · جامع الفنا | Koutoubia · Bahia-Palast · Djemaa el-Fna
De la tour Hassan aux ruelles des Oudayas, découvrez la capitale au bord du Bouregreg. | Explore the capital from Hassan Tower to the lanes of the Oudayas overlooking the Bouregreg. | Descubre la capital desde la torre Hassan hasta los callejones de los Udayas junto al río. | اكتشف العاصمة من صومعة حسان إلى أزقة الوداية المطلة على أبي رقراق. | Entdecken Sie die Hauptstadt vom Hassan-Turm bis zu den Gassen der Oudayas am Bouregreg.
Tour Hassan · Kasbah des Oudayas · Chellah | Hassan Tower · Kasbah of the Oudayas · Chellah | Torre Hassan · Casba de los Udayas · Chellah | صومعة حسان · قصبة الوداية · شالة | Hassan-Turm · Kasbah der Oudayas · Chellah
Découvrez l’architecture de Casablanca avant une promenade face à l’Atlantique. | Discover Casablanca’s architecture, then take a walk along the Atlantic waterfront. | Conoce la arquitectura de Casablanca y pasea junto al Atlántico. | اكتشف معمار الدار البيضاء ثم تجوّل على كورنيش المحيط الأطلسي. | Entdecken Sie Casablancas Architektur und spazieren Sie am Atlantik entlang.
Mosquée Hassan II · Habous · Corniche | Hassan II Mosque · Habous · Corniche | Mezquita Hassan II · Habous · Corniche | مسجد الحسن الثاني · الأحباس · الكورنيش | Hassan-II.-Moschee · Habous · Corniche
Parcourez les ruelles bleues de la médina au pied des montagnes du Rif. | Follow the blue lanes of the medina beneath the Rif Mountains. | Recorre las calles azules de la medina al pie del Rif. | تجوّل في أزقة المدينة الزرقاء عند سفح جبال الريف. | Folgen Sie den blauen Gassen der Medina am Fuße des Rifgebirges.
Place Outa el-Hammam · Kasbah · Ras el-Ma | Outa el-Hammam Square · Kasbah · Ras el-Ma | Plaza Outa el-Hammam · Casba · Ras el-Ma | ساحة وطاء الحمام · القصبة · رأس الماء | Place Outa el-Hammam · Kasbah · Ras el-Ma
Passez de la médina aux panoramas marins du cap Spartel. | Pair a walk through the medina with sweeping sea views at Cape Spartel. | Combina un paseo por la medina con las vistas del cabo Espartel. | من أزقة المدينة القديمة إلى مناظر البحر في رأس سبارطيل. | Verbinden Sie einen Bummel durch die Medina mit dem Meerblick am Kap Spartel.
Kasbah · Cap Spartel · Grottes d’Hercule | Kasbah · Cape Spartel · Caves of Hercules | Casba · Cabo Espartel · Cuevas de Hércules | القصبة · رأس سبارطيل · مغارة هرقل | Kasbah · Kap Spartel · Herkulesgrotten
Explorez à pied les quartiers d’artisans de Fès el-Bali. | Explore the artisan quarters of Fez el-Bali on foot. | Explora a pie los barrios artesanos de Fez el-Bali. | اكتشف أحياء الحرفيين في فاس البالي سيراً على الأقدام. | Erkunden Sie die Handwerkerviertel von Fès el-Bali zu Fuß.
Bab Boujloud · Nejjarine · Tannerie Chouara | Bab Boujloud · Nejjarine · Chouara Tannery | Bab Boujloud · Nejjarine · Curtiduría Chouara | باب بوجلود · النجارين · دار الدباغة شوارة | Bab Boujloud · Nejjarine · Gerberei Chouara
Prévoyez plusieurs jours pour rejoindre les dunes de l’erg Chebbi depuis les villes impériales. | Allow several days to reach the dunes of Erg Chebbi from the imperial cities and explore the area. | Reserva varios días para viajar desde las ciudades imperiales y conocer las dunas de Erg Chebbi. | خصّص عدة أيام للانطلاق من المدن الإمبراطورية واستكشاف كثبان عرق الشبي. | Planen Sie ab den Königsstädten mehrere Tage für die Reise zu den Dünen des Erg Chebbi ein.
Merzouga · Erg Chebbi · Khamlia | Merzouga · Erg Chebbi · Khamlia | Merzouga · Erg Chebbi · Khamlia | مرزوكة · عرق الشبي · الخملية | Merzouga · Erg Chebbi · Khamlia
À la sortie de Marrakech, admirez les collines de pierre dans la lumière du soir. | Leave Marrakech behind for the rocky hills of Agafay in the evening light. | Sal de Marrakech para ver las colinas rocosas de Agafay al atardecer. | غادر مراكش نحو تلال أكفاي الصخرية وقت الغروب. | Erleben Sie die felsigen Hügel von Agafay im Abendlicht vor den Toren Marrakeschs.
Plateau d’Agafay · Lac Lalla Takerkoust | Agafay plateau · Lake Lalla Takerkoust | Meseta de Agafay · Lago Lalla Takerkoust | هضبة أكفاي · بحيرة للا تكركوست | Agafay-Plateau · Lalla-Takerkoust-See
Admirez la baie depuis la kasbah puis longez la plage. | Take in the bay from the hilltop kasbah, then stroll along the beach. | Contempla la bahía desde la casba y pasea por la playa. | استمتع بإطلالة الخليج من القصبة ثم تنزّه على الشاطئ. | Genießen Sie den Blick von der Kasbah über die Bucht und spazieren Sie am Strand entlang.
Agadir Oufella · Marina · Souk El Had | Agadir Oufella · Marina · Souk El Had | Agadir Oufella · Puerto deportivo · Souk El Had | أكادير أوفلا · المارينا · سوق الأحد | Agadir Oufella · Marina · Souk El Had
Suivez les remparts jusqu’au port et ses barques bleues. | Walk the sea walls and look out over the blue boats in the fishing port. | Recorre las murallas y contempla las barcas azules del puerto. | تمشّ على طول الأسوار وصولاً إلى مراكب الميناء الزرقاء. | Spazieren Sie entlang der Stadtmauer zu den blauen Booten im Hafen.
Médina · Skala · Port de pêche | Medina · Skala · Fishing port | Medina · Skala · Puerto pesquero | المدينة القديمة · السقالة · ميناء الصيد | Medina · Skala · Fischereihafen
Remontez la vallée en suivant la rivière jusqu’au village de Setti Fatma. | Follow the river through the valley to the mountain village of Setti Fatma. | Sigue el río por el valle hasta el pueblo de Setti Fatma. | اتبع مجرى النهر عبر الوادي وصولاً إلى قرية ستي فاطمة. | Folgen Sie dem Fluss durch das Tal bis zum Bergdorf Setti Fatma.
Vallée de l’Ourika · Setti Fatma | Ourika Valley · Setti Fatma | Valle de Ourika · Setti Fatma | وادي أوريكا · ستي فاطمة | Ourika-Tal · Setti Fatma
Découvrez les cascades depuis les belvédères et les sentiers bordés d’oliviers. | See the falls from scenic viewpoints and footpaths lined with olive trees. | Admira las cascadas desde los miradores y senderos entre olivos. | تأمل الشلالات من نقاط المشاهدة والمسارات بين أشجار الزيتون. | Entdecken Sie die Wasserfälle von Aussichtspunkten und Wegen zwischen Olivenbäumen aus.
Village d’Ouzoud · Belvédères des cascades | Ouzoud village · Waterfall viewpoints | Pueblo de Ouzoud · Miradores de las cascadas | قرية أوزود · مطلات الشلالات | Dorf Ouzoud · Aussichtspunkte an den Wasserfällen
Fermer | Close | Cerrar | إغلاق | Schließen
Nos services premium | Our Premium Services | Nuestros servicios premium | خدماتنا المميزة | Unsere Premium-Services
Transport d’entreprise | Corporate Travel | Transporte corporativo | نقل الشركات | Firmenfahrten
Transport événementiel | Event Transportation | Transporte para eventos | نقل المناسبات | Eventtransfers
Retrouvez votre chauffeur à l’aéroport ou partez de votre hôtel à Rabat, Casablanca, Marrakech, Fès ou Tanger. | Meet your driver at the airport or leave from your hotel in Rabat, Casablanca, Marrakech, Fez or Tangier. | Encuentre a su chófer en el aeropuerto o salga de su hotel en Rabat, Casablanca, Marrakech, Fez o Tánger. | التقِ بسائقك في المطار أو انطلق من فندقك في الرباط أو الدار البيضاء أو مراكش أو فاس أو طنجة. | Treffen Sie Ihren Fahrer am Flughafen oder starten Sie am Hotel in Rabat, Casablanca, Marrakesch, Fès oder Tanger.
Un chauffeur à l’heure ou à la journée pour vos rendez-vous et vos visites en ville. | Hire a private driver by the hour or for the day for meetings, shopping or sightseeing. | Reserve un chófer por horas o por un día para reuniones, compras o visitas. | احجز سيارة مع سائق بالساعة أو ليوم كامل لمواعيدك وجولاتك داخل المدينة. | Buchen Sie einen Fahrer stundenweise oder für den ganzen Tag für Termine, Einkäufe oder Besichtigungen.
Organisez les déplacements de vos équipes et de vos clients entre hôtels, bureaux et centres de conférences. | Arrange travel for your team and clients between hotels, offices and conference venues. | Organice los traslados de su equipo y sus clientes entre hoteles, oficinas y centros de congresos. | نظّم تنقلات فريقك وعملائك بين الفنادق والمكاتب ومراكز المؤتمرات. | Planen Sie Fahrten für Ihr Team und Ihre Kunden zwischen Hotels, Büros und Tagungsorten.
De Chefchaouen au désert d’Agafay, choisissez vos étapes et explorez le Maroc à votre rythme. | From Chefchaouen to the Agafay Desert, choose your stops and explore Morocco at your own pace. | Desde Chefchaouen hasta el desierto de Agafay, elija sus paradas y explore Marruecos a su ritmo. | من شفشاون إلى صحراء أكفاي، اختر محطاتك واكتشف المغرب على إيقاعك. | Von Chefchaouen bis zur Agafay-Wüste bestimmen Sie Ihre Zwischenstopps und entdecken Marokko in Ihrem Tempo.
Prévoyez les trajets aller et retour de vos invités pour un mariage, un gala ou une soirée privée. | Plan pick-ups and return trips for guests attending your wedding, gala or private celebration. | Organice la ida y la vuelta de sus invitados para bodas, galas o fiestas privadas. | رتّب تنقلات ضيوفك ذهاباً وإياباً لحفلات الزفاف والأمسيات والمناسبات الخاصة. | Organisieren Sie die Hin- und Rückfahrt Ihrer Gäste für Hochzeiten, Galas oder private Feiern.
Demander un devis entreprise | Get a Business Quote | Solicitar presupuesto corporativo | اطلب عرض سعر للشركة | Firmenangebot anfragen
Planifier mon excursion | Plan My Tour | Planificar mi excursión | خطّط لجولتك | Ausflug planen
Organiser le transport | Arrange Guest Transport | Organizar el transporte | رتّب نقل الضيوف | Gästetransfer planen
Bagages à confirmer | Luggage space on request | Equipaje por confirmar | الأمتعة حسب السعة | Gepäck auf Anfrage
Jusqu’à 3 passagers | Up to 3 passengers | Hasta 3 pasajeros | حتى 3 ركاب | Bis zu 3 Fahrgäste
Jusqu’à 6 passagers | Up to 6 passengers | Hasta 6 pasajeros | حتى 6 ركاب | Bis zu 6 Fahrgäste
Jusqu’à 8 passagers | Up to 8 passengers | Hasta 8 pasajeros | حتى 8 ركاب | Bis zu 8 Fahrgäste
Jusqu’à 20 passagers | Up to 20 passengers | Hasta 20 pasajeros | حتى 20 راكبًا | Bis zu 20 Fahrgäste
Classe Confort | Comfort Class | Clase Confort | فئة الراحة | Komfortklasse
Classe Affaires | Business Class | Clase Ejecutiva | درجة رجال الأعمال | Business Class
SUV Premium | Premium SUV | SUV Premium | سيارة SUV فاخرة | Premium-SUV
Van Affaires | Executive Van | Van Ejecutiva | فان رجال الأعمال | Business-Van
Voyages en famille | Family trips | Viajes en familia | رحلات عائلية | Familienreisen
Excursions privées | Private Tours | Excursiones privadas | جولات خاصة | Private Ausflüge
Déplacements professionnels | Business travel | Viajes de negocios | رحلات الأعمال | Geschäftsreisen
Chauffeur privé | Private Chauffeur | Chófer privado | سائق خاص | Privatchauffeur
Transferts de groupe | Group transfers | Traslados de grupos | تنقلات المجموعات | Gruppentransfers
Circuits sur mesure | Tailor-made tours | Circuitos a medida | جولات حسب الطلب | Individuelle Touren
Accueil | Home | Inicio | الرئيسية | Startseite
FAQ | FAQ | Preguntas frecuentes | الأسئلة الشائعة | FAQ
Véhicule précédent | Previous vehicle | Vehículo anterior | السيارة السابقة | Vorheriges Fahrzeug
Véhicule suivant | Next vehicle | Vehículo siguiente | السيارة التالية | Nächstes Fahrzeug
Réserver | Book | Reservar | احجز | Buchen
Véhicule souhaité | Preferred vehicle | Vehículo preferido | السيارة المفضلة | Wunschfahrzeug
Sans préférence | No preference | Sin preferencia | بدون تفضيل | Keine Präferenz
Choisir | Select | Elegir | اختر | Auswählen
Capacité à confirmer | Capacity on request | Capacidad a consultar | عدد المقاعد حسب الطلب | Sitzplätze auf Anfrage
Minibus | Minibus | Minibús | حافلة صغيرة | Kleinbus
Mercedes-Benz Classe E | Mercedes-Benz E-Class | Mercedes-Benz Clase E | مرسيدس بنز الفئة E | Mercedes-Benz E-Klasse
Choisissez votre véhicule au Maroc | Choose your vehicle in Morocco | Elija su vehículo en Marruecos | اختر سيارتك في المغرب | Ihr Fahrzeug in Marokko
Nous confirmerons la disponibilité, la place pour vos bagages et le tarif avant la réservation. | We’ll confirm availability, luggage space and the fare before you book. | Confirmaremos la disponibilidad, el espacio para el equipaje y el precio antes de reservar. | قبل الحجز، نؤكد لكم توفر السيارة والمساحة المخصصة للأمتعة والسعر. | Vor der Buchung bestätigen wir Verfügbarkeit, Gepäckraum und Fahrpreis.
Maroc | Morocco | Marruecos | المغرب | Marokko
Royaume-Uni | United Kingdom | Reino Unido | المملكة المتحدة | Vereinigtes Königreich
Pays du trajet | Travel country | País del viaje | بلد الرحلة | Reiseland
heure britannique | UK local time | hora británica | بتوقيت المملكة المتحدة | britische Ortszeit
Trajet sur demande | Custom journey | Viaje a medida | رحلة حسب الطلب | Individuelle Fahrt
Nos véhicules | Our fleet | Nuestros vehículos | سياراتنا | Unsere Fahrzeuge
Un véhicule pour votre voyage | A vehicle for your journey | Un vehículo para su viaje | سيارة تناسب رحلتكم | Das passende Fahrzeug
Lors de votre demande, précisez le nombre de passagers et de bagages. Notre équipe vous confirmera le véhicule proposé et le prix avant la réservation. | Tell us how many people are travelling and how much luggage you have. We’ll confirm the vehicle and fare before you book. | Indique cuántas personas viajan y cuánto equipaje llevan. Le confirmaremos el vehículo y el precio antes de reservar. | أخبرونا بعدد الركاب والأمتعة لنؤكد لكم السيارة المقترحة والسعر قبل الحجز. | Teilen Sie uns die Anzahl der Personen und Gepäckstücke mit. Wir bestätigen Fahrzeug und Preis vor der Buchung.
Chauffeur privé haut de gamme | Premium Chauffeur Services | Servicio de chófer de lujo | خدمات سائق خاص متميزة | Exklusiver Chauffeurservice
au Royaume-Uni | in the UK | en el Reino Unido | في المملكة المتحدة | im Vereinigten Königreich
Transferts privés, chauffeurs professionnels et voyages sur mesure dans tout le Royaume-Uni. | Private transfers, professional chauffeurs and personalised travel experiences across the United Kingdom. | Traslados privados, chóferes profesionales y viajes a medida por todo el Reino Unido. | تنقّلات خاصة وسائقون محترفون ورحلات مصمّمة حسب رغباتكم في جميع أنحاء المملكة المتحدة. | Private Transfers, professionelle Chauffeure und individuelle Reisen im gesamten Vereinigten Königreich.
Demander un devis pour le Royaume-Uni | Request a UK Quote | Solicitar presupuesto para el Reino Unido | اطلب عرض سعر لرحلتك في بريطانيا | Angebot für eine UK-Fahrt anfragen
Réservation | Book a ride | Reservar | الحجز | Fahrt buchen
Contact | Contact | Contacto | تواصل معنا | Kontakt
Notre société | Our company | Nuestra empresa | شركتنا | Über uns
À propos de Morocco UK Travel | About Morocco UK Travel | Sobre Morocco UK Travel | عن Morocco UK Travel | Über Morocco UK Travel
Morocco UK Travel est une société de transport touristique présente au Maroc et au Royaume-Uni. Nous sommes spécialisés dans les transferts privés, les services de chauffeur et les circuits sur mesure. | Morocco UK Travel is a tourist transport company operating in Morocco and the United Kingdom, specialising in private transfers, chauffeur services and tailor-made tours. | Morocco UK Travel es una empresa de transporte turístico que opera en Marruecos y el Reino Unido, especializada en traslados privados, servicios de chófer y circuitos a medida. | تعمل شركة Morocco UK Travel في مجال النقل السياحي في المغرب والمملكة المتحدة، وتتخصص في التنقلات الخاصة وخدمات السائق الخاص والجولات السياحية المصممة حسب الطلب. | Morocco UK Travel ist ein touristisches Transportunternehmen in Marokko und im Vereinigten Königreich. Wir sind auf private Transfers, Chauffeurdienste und maßgeschneiderte Rundreisen spezialisiert.
Le Maroc est au cœur de notre activité. Nous allions notre connaissance du terrain aux standards internationaux de service pour vous offrir des trajets confortables, fiables et adaptés à vos besoins. | With a strong focus on Morocco, we combine local expertise with international service standards to deliver comfortable, reliable and personalised travel experiences. | Con Marruecos como destino principal, combinamos nuestro conocimiento local con estándares internacionales de servicio para ofrecer viajes cómodos, fiables y personalizados. | نركّز بشكل خاص على المغرب ونجمع بين خبرتنا المحلية ومعايير الخدمة الدولية لنوفّر لكم رحلات مريحة وموثوقة تناسب احتياجاتكم. | Unser Schwerpunkt liegt auf Marokko. Wir verbinden Ortskenntnis mit internationalen Servicestandards und gestalten Ihre Reisen komfortabel, zuverlässig und individuell.
Téléphone / WhatsApp | Phone / WhatsApp | Teléfono / WhatsApp | الهاتف / واتساب | Telefon / WhatsApp
Indicatif du pays | Country calling code | Prefijo del país | رمز الاتصال الدولي | Ländervorwahl
Votre numéro | Your phone number | Tu número de teléfono | رقم هاتفك | Ihre Telefonnummer
Autre pays | Other country | Otro país | بلد آخر | Anderes Land
Saisissez le numéro complet avec son indicatif, par exemple +212 612 345 678. | Enter your full number with the country code, for example +212 612 345 678. | Introduce el número completo con el prefijo, por ejemplo +212 612 345 678. | أدخل الرقم الكامل مع رمز البلد، مثل +212 612 345 678. | Geben Sie die vollständige Nummer mit Ländervorwahl ein, zum Beispiel +212 612 345 678.
Saisissez un numéro de téléphone valide avec son indicatif. | Enter a valid phone number with its country code. | Introduce un número válido con el prefijo de tu país. | أدخل رقم هاتف صالحًا مع رمز البلد. | Geben Sie eine gültige Telefonnummer mit Ländervorwahl ein.
JJ/MM/AAAA | DD/MM/YYYY | DD/MM/AAAA | DD/MM/YYYY | TT/MM/JJJJ
Choisissez une date à partir d’aujourd’hui. | Choose today or a future date. | Elige la fecha de hoy o una posterior. | اختر تاريخ اليوم أو تاريخًا لاحقًا. | Wählen Sie das heutige Datum oder ein zukünftiges Datum.
Découvrez-nous sur Instagram | Discover Us on Instagram | Descúbrenos en Instagram | اكتشفوا رحلاتنا على إنستغرام | Entdecken Sie uns auf Instagram
Découvrez nos véhicules et les coulisses de nos trajets privés au Maroc et au Royaume-Uni. | Explore our fleet and go behind the scenes on private journeys across Morocco and the UK. | Conoce nuestra flota y descubre cómo preparamos cada viaje privado en Marruecos y el Reino Unido. | تعرّفوا على سياراتنا وشاهدوا كواليس رحلاتنا الخاصة في المغرب والمملكة المتحدة. | Lernen Sie unsere Fahrzeuge kennen und begleiten Sie uns auf privaten Fahrten durch Marokko und Großbritannien.
Voir le profil Instagram | View our Instagram profile | Ver el perfil de Instagram | شاهد صفحتنا على إنستغرام | Instagram-Profil ansehen
Ouvrir le menu | Open menu | Abrir menú | فتح القائمة | Menü öffnen
Navigation principale | Main navigation | Navegación principal | القائمة الرئيسية | Hauptnavigation
Services | Services | Servicios | الخدمات | Leistungen
Tarifs | Rates | Tarifas | الأسعار | Preise
Excursions | Tours | Excursiones | الجولات | Ausflüge
Transport touristique premium • 24/7 | PREMIUM TOURIST TRANSPORT • 24/7 | Transporte turístico premium • 24/7 | نقل سياحي فاخر • على مدار الساعة | Premium-Reiseservice • 24/7
Morocco UK Travel | Morocco UK Travel | Morocco UK Travel | Morocco UK Travel | Morocco UK Travel
Morocco UK Travel — Transport touristique au Maroc et au Royaume-Uni | Morocco UK Travel — Morocco Tours, Transfers & UK Travel | Morocco UK Travel — Transporte turístico en Marruecos y Reino Unido | Morocco UK Travel — النقل السياحي في المغرب والمملكة المتحدة | Morocco UK Travel — Marokko-Reisen und Transfers im Vereinigten Königreich
Morocco UK Travel, accueil | Morocco UK Travel, home | Morocco UK Travel, inicio | Morocco UK Travel، الصفحة الرئيسية | Morocco UK Travel, Startseite
Choisir la langue | Choose language | Elegir idioma | اختر اللغة | Sprache wählen
Réserver sur WhatsApp | Book on WhatsApp | Reservar por WhatsApp | احجز عبر واتساب | Per WhatsApp buchen
Bonjour Morocco UK Travel, je souhaite réserver un trajet. | Hello Morocco UK Travel, I’d like to book a ride. | Hola, Morocco UK Travel. Quiero reservar un trayecto. | مرحبًا Morocco UK Travel، أود حجز رحلة. | Hallo Morocco UK Travel, ich möchte eine Fahrt buchen.
Découvrez le Maroc. | Discover Morocco. | Descubra Marruecos. | اكتشف المغرب. | Entdecken Sie Marokko.
Voyagez avec élégance. | Travel in Style. | Viaje con estilo. | سافر بأناقة. | Reisen Sie mit Stil.
Depuis Rabat, Morocco UK Travel organise vos transferts et excursions privées au Maroc. Nous proposons aussi des trajets sur demande au Royaume-Uni. | Based in Rabat, Morocco UK Travel arranges airport transfers and private tours across Morocco. We also offer travel in the UK on request. | Desde Rabat, Morocco UK Travel organiza traslados y excursiones privadas por Marruecos. También ofrecemos viajes en el Reino Unido bajo petición. | من الرباط، تنظم Morocco UK Travel تنقلاتكم من وإلى المطارات ورحلاتكم الخاصة عبر المغرب. ونوفر أيضاً خدمات النقل في المملكة المتحدة حسب الطلب. | Von Rabat aus organisiert Morocco UK Travel Transfers und private Ausflüge in ganz Marokko. Auf Anfrage bieten wir auch Fahrten im Vereinigten Königreich an.
Transferts aéroport, chauffeurs privés et excursions sur mesure au Maroc. Nos services sont aussi disponibles au Royaume-Uni. | Airport transfers, private chauffeurs and tailor-made tours across Morocco. Also available in the UK. | Traslados al aeropuerto, chóferes privados y excursiones a medida por Marruecos. También en el Reino Unido. | توصيل من وإلى المطار، وسائقون خاصون وجولات حسب رغبتك في المغرب. خدماتنا متاحة أيضاً في المملكة المتحدة. | Flughafentransfers, private Chauffeure und individuelle Touren in Marokko. Auch in Großbritannien verfügbar.
Menu | Menu | Menú | القائمة | Menü
Demander un devis | Request a Quote | Pedir presupuesto | اطلب عرض سعر | Angebot anfragen
Réservez votre trajet | Book Your Ride | Reserva tu viaje | احجز رحلتك | Fahrt buchen
Recevez un devis et confirmez votre réservation sur WhatsApp. | Get a quote and confirm your booking on WhatsApp. | Recibe un presupuesto y confirma tu reserva por WhatsApp. | احصل على عرض سعر وأكّد حجزك عبر واتساب. | Erhalten Sie ein Angebot und bestätigen Sie Ihre Buchung per WhatsApp.
Service | Service | Servicio | الخدمة | Leistung
Transfert aéroport | Airport transfer | Traslado de aeropuerto | تنقل من أو إلى المطار | Flughafentransfer
Trajet inter-villes | City-to-City Transfers | Viaje entre ciudades | رحلة بين المدن | Fahrt zwischen Städten
Chauffeur à la demande | Private Chauffeur | Chófer a disposición | سائق عند الطلب | Chauffeur auf Anfrage
Excursion privée | Private Tours | Excursión privada | جولة خاصة | Privater Ausflug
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
Transferts et excursions | Transfers and excursions | Traslados y excursiones | التنقلات والرحلات | Transfers und Ausflüge
Prise en charge de voyageurs à l’aéroport | Travelers being picked up at the airport | Recogida de viajeros en el aeropuerto | استقبال مسافرين في المطار | Abholung von Reisenden am Flughafen
Transferts aéroport | Airport Transfers | Traslados de aeropuerto | تنقلات المطار | Flughafentransfers
Prise en charge à l’aéroport, à votre hôtel ou à votre adresse. Rabat, Casablanca, Marrakech, Fès et Tanger. | Pickup at the airport, your hotel or your address in Rabat, Casablanca, Marrakech, Fez and Tangier. | Recogida en el aeropuerto, en tu hotel o en tu dirección en Rabat, Casablanca, Marrakech, Fez y Tánger. | الاستقبال في المطار أو الفندق أو عنوانك في الرباط والدار البيضاء ومراكش وفاس وطنجة. | Abholung am Flughafen, am Hotel oder an Ihrer Adresse in Rabat, Casablanca, Marrakesch, Fès und Tanger.
Réserver un transfert | Book a Transfer | Reservar un traslado | احجز تنقلًا | Transfer buchen
Véhicule avec chauffeur sur la route | Chauffeured vehicle on the road | Vehículo con chófer en carretera | سيارة مع سائق على الطريق | Fahrzeug mit Chauffeur unterwegs
Trajets inter-villes | City-to-City Transfers | Viajes entre ciudades | رحلات بين المدن | Fahrten zwischen Städten
Voyagez de porte à porte entre les villes du Maroc, à l’heure de votre choix. | Travel door to door between Moroccan cities at a time that suits you. | Viaja de puerta a puerta entre ciudades de Marruecos a la hora que elijas. | تنقّل من الباب إلى الباب بين مدن المغرب في الوقت الذي تختاره. | Reisen Sie zur gewünschten Uhrzeit von Tür zu Tür zwischen marokkanischen Städten.
Choisir un trajet | Book a Ride | Elegir un trayecto | اختر رحلة | Fahrt auswählen
Chauffeur et voiture devant un hôtel | Chauffeur and car outside a hotel | Chófer y coche frente a un hotel | سائق وسيارة أمام فندق | Chauffeur und Auto vor einem Hotel
Un véhicule avec chauffeur à l’heure ou à la journée, pour vos rendez-vous et déplacements. | A vehicle and driver by the hour or day for appointments and other trips. | Vehículo con chófer por horas o por días para tus citas y desplazamientos. | سيارة مع سائق بالساعة أو باليوم لمواعيدك وتنقلاتك. | Ein Fahrzeug mit Chauffeur stunden- oder tageweise für Ihre Termine und Fahrten.
Demander une mise à disposition | Request a Chauffeur | Solicitar un chófer | اطلب سائقًا خاصًا | Chauffeur anfragen
MAROC · TRANSFERTS AÉROPORT | MOROCCO · AIRPORT TRANSFERS | MARRUECOS · TRASLADOS AL AEROPUERTO | المغرب · تنقلات المطار | MAROKKO · FLUGHAFENTRANSFERS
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
Un service d’exception. Des tarifs compétitifs. | Exceptional Service. Competitive Rates. | Servicio excepcional. Tarifas competitivas. | خدمة متميزة وأسعار تنافسية | Erstklassiger Service. Attraktive Preise.
Profitez du confort d’un trajet privé, adapté à vos besoins à chaque étape. | Enjoy the comfort of private travel, with every journey tailored to your needs. | Disfrute de la comodidad del transporte privado, con cada trayecto adaptado a sus necesidades. | استمتع براحة التنقل الخاص في كل رحلة، مع خدمة تناسب احتياجاتك. | Genießen Sie den Komfort privater Fahrten, die auf Ihre Bedürfnisse zugeschnitten sind.
Tarifs compétitifs | Competitive Rates | Tarifas competitivas | أسعار تنافسية | Attraktive Preise
Chauffeurs professionnels | Professional Chauffeurs | Chóferes profesionales | سائقون محترفون | Professionelle Fahrer
Disponibilité 24 h/24 et 7 j/7 | 24/7 Availability | Disponibilidad 24/7 | متاحون على مدار الساعة | Rund um die Uhr verfügbar
Départ de votre hôtel avec chauffeur privé. Choisissez votre destination pour demander un devis personnalisé. | Leave from your hotel with a private chauffeur. Choose a destination to request a personalised quote. | Salga de su hotel con chófer privado. Elija un destino para solicitar un presupuesto personalizado. | انطلق من فندقك مع سائق خاص. اختر وجهتك لطلب عرض سعر يناسب رحلتك. | Starten Sie mit einem privaten Fahrer ab Ihrem Hotel. Wählen Sie Ihr Ziel für ein individuelles Angebot.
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
QUESTIONS FRÉQUENTES | FREQUENTLY ASKED QUESTIONS | PREGUNTAS FRECUENTES | الأسئلة الشائعة | HÄUFIG GESTELLTE FRAGEN
Avant le départ | Before You Go | Antes de viajar | قبل الانطلاق | Vor der Abfahrt
Comment réserver un transfert privé ? | How do I book a private transfer? | ¿Cómo reservo un traslado privado? | كيف أحجز تنقّلاً خاصاً؟ | Wie buche ich einen privaten Transfer?
Remplissez le formulaire et envoyez votre demande sur WhatsApp. Notre équipe vous indiquera le tarif et les disponibilités avant de confirmer la réservation. | Complete the form and send your request via WhatsApp. We’ll check availability and share the fare before confirming your booking. | Rellena el formulario y envía tu solicitud por WhatsApp. Te indicaremos el precio y la disponibilidad antes de confirmar la reserva. | املأ النموذج وأرسل طلبك عبر واتساب. سنبلغك بالسعر والتوافر قبل تأكيد الحجز. | Füllen Sie das Formular aus und senden Sie Ihre Anfrage per WhatsApp. Vor der Buchungsbestätigung teilen wir Ihnen Preis und Verfügbarkeit mit.
Où retrouver mon chauffeur ? | Where will I meet my chauffeur? | ¿Dónde me recogerá el chófer? | أين ألتقي بالسائق؟ | Wo treffe ich meinen Fahrer?
Indiquez votre numéro de vol ou votre adresse de départ. Nous conviendrons ensemble du point de rendez-vous avant le trajet. | Send us your flight number or pick-up address. We’ll agree on the exact meeting point with you before your trip. | Envíanos tu número de vuelo o la dirección de recogida. Acordaremos contigo el punto de encuentro antes del viaje. | أرسل لنا رقم رحلتك الجوية أو عنوان الانطلاق. سنتفق معك على نقطة اللقاء بدقة قبل الرحلة. | Senden Sie uns Ihre Flugnummer oder Abholadresse. Den genauen Treffpunkt vereinbaren wir vor der Fahrt mit Ihnen.
Que faire si mon vol est retardé ? | What if my flight is delayed? | ¿Qué hago si se retrasa mi vuelo? | ماذا أفعل إذا تأخرت رحلتي الجوية؟ | Was mache ich bei einer Flugverspätung?
Envoyez-nous votre numéro de vol et la nouvelle heure d’arrivée sur WhatsApp dès que possible. Nous vérifierons si nous pouvons décaler votre prise en charge. | Message us on WhatsApp with your flight number and revised arrival time as soon as possible. We’ll check whether we can adjust your pick-up. | Envíanos por WhatsApp tu número de vuelo y la nueva hora de llegada cuanto antes. Comprobaremos si podemos ajustar la recogida. | أرسل لنا رقم الرحلة وموعد الوصول الجديد عبر واتساب في أقرب وقت. سنتحقق من إمكانية تعديل موعد استقبالك. | Schicken Sie uns möglichst früh Ihre Flugnummer und die neue Ankunftszeit per WhatsApp. Wir prüfen, ob wir die Abholzeit anpassen können.
Êtes-vous disponibles 24 h/24 ? | Are your services available 24/7? | ¿Ofrecéis servicio las 24 horas? | هل تتوفر خدماتكم على مدار الساعة؟ | Sind Sie rund um die Uhr verfügbar?
Oui, tous les jours, y compris la nuit. Envoyez-nous la date et l’heure locale de départ pour vérifier la disponibilité d’un véhicule. | Yes, we operate around the clock. Send us your date and local pick-up time so we can check vehicle availability. | Sí, todos los días, también de noche. Indícanos la fecha y la hora local de recogida para comprobar la disponibilidad del vehículo. | نعم، نعمل على مدار الساعة طوال الأسبوع. أرسل لنا التاريخ وموعد الانطلاق بالتوقيت المحلي لنتحقق من توفر سيارة. | Ja, wir sind täglich rund um die Uhr erreichbar. Nennen Sie uns Datum und Abholzeit in Ortszeit, damit wir die Fahrzeugverfügbarkeit prüfen können.
Quels moyens de paiement acceptez-vous ? | Which payment methods do you accept? | ¿Qué formas de pago aceptáis? | ما طرق الدفع المقبولة؟ | Welche Zahlungsmethoden akzeptieren Sie?
Précisez votre moyen de paiement préféré sur WhatsApp. Nous vous indiquerons les options disponibles pour votre trajet avant la réservation. | Send us your preferred payment method via WhatsApp. We’ll confirm the options for your trip before you book. | Indícanos por WhatsApp cómo prefieres pagar. Te confirmaremos las opciones disponibles para tu viaje antes de reservar. | أخبرنا عبر واتساب بطريقة الدفع التي تفضّلها، وسنوضح لك الخيارات المتاحة لرحلتك قبل الحجز. | Teilen Sie uns per WhatsApp Ihre bevorzugte Zahlungsart mit. Wir bestätigen Ihnen vor der Buchung die verfügbaren Optionen.
Puis-je personnaliser mon itinéraire ? | Can I customise my itinerary? | ¿Puedo personalizar mi itinerario? | هل يمكنني تخصيص مسار الرحلة؟ | Kann ich meine Route individuell planen?
Oui. Pour un trajet avec plusieurs arrêts ou un aller-retour, indiquez les étapes et les horaires souhaités. Nous vous enverrons un devis personnalisé. | Yes. For multiple stops or a return trip, send us your route and preferred times. We’ll prepare a personalised quote. | Sí. Para viajes con varias paradas o de ida y vuelta, envíanos la ruta y los horarios que prefieras. Te prepararemos un presupuesto personalizado. | نعم. لرحلة بعدة محطات أو ذهاباً وإياباً، أرسل لنا المسار والمواعيد التي تناسبك لنعدّ لك عرض سعر خاصاً. | Ja. Für mehrere Zwischenstopps oder eine Rückfahrt senden Sie uns Ihre Route und Wunschzeiten. Wir erstellen ein individuelles Angebot.
Comment modifier ou annuler ma réservation ? | How do I change or cancel my booking? | ¿Cómo cambio o cancelo mi reserva? | كيف أعدّل حجزي أو ألغيه؟ | Wie ändere oder storniere ich meine Buchung?
Contactez-nous dès que possible sur WhatsApp avec les détails de votre réservation. Nous vérifierons les conditions applicables et les éventuels frais. | Contact us on WhatsApp as soon as possible with your booking details. We’ll check the terms of your booking and let you know if any fees apply. | Escríbenos por WhatsApp cuanto antes con los datos de tu reserva. Revisaremos las condiciones y te indicaremos si hay algún cargo. | تواصل معنا عبر واتساب في أقرب وقت وأرسل تفاصيل الحجز. سنراجع الشروط ونخبرك بأي رسوم قد تنطبق. | Senden Sie uns Ihre Buchungsdaten möglichst früh per WhatsApp. Wir prüfen die Bedingungen und informieren Sie über mögliche Gebühren.
Basés à Rabat, nous organisons vos transferts privés et excursions au Maroc et au Royaume-Uni. | Based in Rabat, we arrange private transfers and tours across Morocco and the UK. | Desde Rabat organizamos traslados privados y excursiones por Marruecos y el Reino Unido. | من مقرّنا في الرباط، ننظّم تنقّلات وجولات خاصة في المغرب والمملكة المتحدة. | Von Rabat aus organisieren wir private Transfers und Touren in Marokko und Großbritannien.
Découvrir | Explore | Descubrir | استكشف | Entdecken
Veuillez renseigner ce lieu. | Please enter this location. | Indica este lugar. | يرجى إدخال هذا المكان. | Bitte geben Sie diesen Ort ein.
Bonjour Morocco UK Travel, je souhaite un devis. | Hello Morocco UK Travel, I’d like a quote. | Hola, Morocco UK Travel. Quiero pedir presupuesto. | مرحبًا Morocco UK Travel، أود الحصول على عرض سعر. | Hallo Morocco UK Travel, ich möchte ein Angebot anfragen.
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

document.addEventListener('click', event => {
  if (!languageMenu.contains(event.target)) languageMenu.open = false;
});
languageMenu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && languageMenu.open) {
    event.preventDefault();
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus();
  }
});

const drawer = document.getElementById('site-drawer');
const openerButton = document.getElementById('menu-open');
openerButton.addEventListener('click', () => {
  languageMenu.open = false;
  drawer.showModal();
  drawer.querySelector('nav').scrollTop = 0;
  openerButton.setAttribute('aria-expanded', 'true');
  document.documentElement.classList.add('drawer-active');
});
drawer.addEventListener('click', event => {
  if (event.target.closest('a,button') || (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left)) {
    drawer.close();
    document.documentElement.classList.remove('drawer-active');
  }
});
drawer.addEventListener('close', () => {
  if (!drawer.open) {
    openerButton.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('drawer-active');
  }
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
    whatsappLink(translate('Bonjour Morocco UK Travel, je souhaite réserver un trajet.'));
}

document.querySelectorAll('[data-policy]').forEach(link => {
  link.href = link.dataset.policy + '-' + language + '.html';
});
