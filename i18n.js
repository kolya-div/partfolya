// All site texts in three languages: en, ru, uz.
// To fix a translation, edit the text here. Project names and logos stay the same in every language.

const UI = {
  en: {
    pageTitle: 'Atabek Shamshetovich — Entrepreneur & Founder',
    pageDesc: 'Atabek Shamshetovich is an entrepreneur from Uzbekistan building ventures in travel technology, football, defense technology, gold trade and aerospace.',
    navProjects: 'Projects', navContact: 'Contact',
    role: 'Entrepreneur · Founder',
    tagline: 'Building businesses. Creating opportunities. Connecting markets.',
    quote: 'I welcome opportunities for cooperation and meaningful partnerships.',
    intro1: 'I am an entrepreneur from Uzbekistan with experience in business management, strategic development and international cooperation. My interests run through travel technology, sports, international trade, and aerospace and military innovation.',
    intro2: 'My vision is to build internationally connected businesses that create long-term value, encourage innovation and form meaningful partnerships across industries and markets.',
    btn: 'Explore my projects',
    projectsTitle: 'My projects', readMore: 'Read more',
    contactTitle: 'Contact me',
    close: 'Close', chooseLang: 'Language', choosePhoto: 'Choose photo', photoN: 'Photo',
    carouselLabel: 'Photos of Atabek', home: 'Atabek Shamshetovich, home',
    alt1: 'Atabek in a black suit, seated in an office',
    alt2: 'Atabek in a black suit, standing in his office',
    alt3: 'Portrait of Atabek wearing glasses',
    logoOf: 'logo'
  },
  ru: {
    pageTitle: 'Атабек Шамшетович — предприниматель и основатель',
    pageDesc: 'Атабек Шамшетович — предприниматель из Узбекистана, развивающий проекты в сфере туристических технологий, футбола, оборонных технологий, торговли золотом и аэрокосмической отрасли.',
    navProjects: 'Проекты', navContact: 'Контакты',
    role: 'Предприниматель · Основатель',
    tagline: 'Создаю бизнесы. Открываю возможности. Соединяю рынки.',
    quote: 'Открыт к сотрудничеству и значимым партнёрствам.',
    intro1: 'Я предприниматель из Узбекистана с опытом в управлении бизнесом, стратегическом развитии и международном сотрудничестве. Мои интересы охватывают туристические технологии, спорт, международную торговлю, а также аэрокосмические и военные инновации.',
    intro2: 'Моя цель — создавать международно связанные бизнесы, которые формируют долгосрочную ценность, поддерживают инновации и выстраивают значимые партнёрства в разных отраслях и на разных рынках.',
    btn: 'Смотреть проекты',
    projectsTitle: 'Мои проекты', readMore: 'Подробнее',
    contactTitle: 'Связаться со мной',
    close: 'Закрыть', chooseLang: 'Язык', choosePhoto: 'Выбрать фото', photoN: 'Фото',
    carouselLabel: 'Фотографии Атабека', home: 'Атабек Шамшетович, главная',
    alt1: 'Атабек в чёрном костюме, сидит в офисе',
    alt2: 'Атабек в чёрном костюме, стоит в своём кабинете',
    alt3: 'Портрет Атабека в очках',
    logoOf: 'логотип'
  },
  uz: {
    pageTitle: 'Atabek Shamshetovich — tadbirkor va asoschi',
    pageDesc: 'Atabek Shamshetovich — O\'zbekistonlik tadbirkor. Sayohat texnologiyalari, futbol, mudofaa texnologiyalari, oltin savdosi va aerokosmik sohalarida loyihalar quradi.',
    navProjects: 'Loyihalar', navContact: 'Aloqa',
    role: 'Tadbirkor · Asoschi',
    tagline: 'Biznes quraman. Imkoniyatlar yarataman. Bozorlarni bog\'layman.',
    quote: 'Hamkorlik va mazmunli sheriklik uchun imkoniyatlarga ochiqman.',
    intro1: 'Men O\'zbekistonlik tadbirkorman. Biznesni boshqarish, strategik rivojlantirish va xalqaro hamkorlik sohalarida tajribam bor. Qiziqishlarim sayohat texnologiyalari, sport, xalqaro savdo hamda aerokosmik va harbiy innovatsiyalarni qamrab oladi.',
    intro2: 'Maqsadim — uzoq muddatli qiymat yaratadigan, innovatsiyalarni rag\'batlantiradigan va turli soha hamda bozorlarda mazmunli hamkorliklar o\'rnatadigan, xalqaro miqyosda bog\'langan bizneslar qurish.',
    btn: 'Loyihalarimni ko\'rish',
    projectsTitle: 'Mening loyihalarim', readMore: 'Batafsil',
    contactTitle: 'Men bilan bog\'lanish',
    close: 'Yopish', chooseLang: 'Til', choosePhoto: 'Rasmni tanlash', photoN: 'Rasm',
    carouselLabel: 'Atabekning suratlari', home: 'Atabek Shamshetovich, bosh sahifa',
    alt1: 'Atabek qora kostyumda, ofisda o\'tiribdi',
    alt2: 'Atabek qora kostyumda, o\'z kabinetida turibdi',
    alt3: 'Atabekning ko\'zoynakli portreti',
    logoOf: 'logotipi'
  }
};

const PROJECTS = [
  {
    id: 'tickbron', name: 'TICKBRON', logo: 'assets/tickbron.jpg', bg: 'cream',
    en: {
      full: 'International Travel Technology Platform',
      short: 'A global hotel booking platform for travellers and hospitality partners.',
      facts: [['Sector', 'TravelTech'], ['Markets', 'Uzbekistan, Dubai (UAE), Nigeria'], ['Models', 'B2C and B2B']],
      blocks: [
        { p: 'TICKBRON is an international TravelTech initiative focused on developing a digital platform for global hotel reservations and hospitality services, with business development activities in Uzbekistan, Dubai (United Arab Emirates), and Nigeria.' },
        { p: 'The project aims to connect travellers, hotels, and international business partners through an accessible and technology-driven booking ecosystem.' },
        { h: 'Vision', p: 'To build a globally recognised TravelTech platform that simplifies accommodation booking and connects the international hospitality industry through digital innovation.' },
        { h: 'Mission', p: 'To make travel more accessible through convenient booking solutions, expanding international hotel partnerships, and creating new opportunities for cooperation across global markets.' },
        { h: 'Business development', p: 'TICKBRON is built around two strategic directions: B2C and B2B. The B2C model focuses on individual travellers and international hotel reservations. The B2B model focuses on hotel partnerships, corporate accommodation solutions, and hospitality distribution.' },
        { h: 'International presence and market development', p: 'TICKBRON is developing its business presence across Uzbekistan, Dubai (United Arab Emirates), and Nigeria, while exploring opportunities in other international markets, particularly across Europe, Asia, Africa, and the Middle East.' },
        { h: 'Technology and innovation', p: 'TICKBRON aims to integrate artificial intelligence, multilingual customer assistance, automated business processes, and CRM solutions to create an efficient and scalable operational ecosystem.' },
        { h: 'Long-term ambition', p: 'To establish TICKBRON as an internationally competitive TravelTech brand, connecting people, accommodation providers, and business opportunities across borders.' }
      ],
      tagline: 'Think Globally. Connect Internationally. Travel Without Boundaries.'
    },
    ru: {
      full: 'Международная платформа туристических технологий',
      short: 'Глобальная платформа бронирования отелей для путешественников и партнёров индустрии гостеприимства.',
      facts: [['Сфера', 'TravelTech'], ['Рынки', 'Узбекистан, Дубай (ОАЭ), Нигерия'], ['Модели', 'B2C и B2B']],
      blocks: [
        { p: 'TICKBRON — международная TravelTech-инициатива по разработке цифровой платформы для глобального бронирования отелей и услуг гостеприимства. Развитие бизнеса ведётся в Узбекистане, Дубае (Объединённые Арабские Эмираты) и Нигерии.' },
        { p: 'Проект объединяет путешественников, отели и международных деловых партнёров в доступной технологичной экосистеме бронирования.' },
        { h: 'Видение', p: 'Создать всемирно признанную TravelTech-платформу, которая упрощает бронирование жилья и объединяет международную индустрию гостеприимства с помощью цифровых инноваций.' },
        { h: 'Миссия', p: 'Сделать путешествия доступнее за счёт удобных решений для бронирования, расширения международного партнёрства с отелями и новых возможностей сотрудничества на мировых рынках.' },
        { h: 'Развитие бизнеса', p: 'TICKBRON строится на двух стратегических направлениях: B2C и B2B. Модель B2C ориентирована на индивидуальных путешественников и международное бронирование отелей. Модель B2B — на партнёрство с отелями, корпоративные решения по размещению и дистрибуцию в сфере гостеприимства.' },
        { h: 'Международное присутствие и развитие рынков', p: 'TICKBRON развивает присутствие в Узбекистане, Дубае (ОАЭ) и Нигерии и изучает возможности на других международных рынках, прежде всего в Европе, Азии, Африке и на Ближнем Востоке.' },
        { h: 'Технологии и инновации', p: 'TICKBRON планирует внедрить искусственный интеллект, многоязычную поддержку клиентов, автоматизацию бизнес-процессов и CRM-решения, чтобы создать эффективную и масштабируемую операционную экосистему.' },
        { h: 'Долгосрочная цель', p: 'Сделать TICKBRON конкурентоспособным на международном уровне TravelTech-брендом, который соединяет людей, поставщиков жилья и деловые возможности по всему миру.' }
      ],
      tagline: 'Мысли глобально. Объединяй мир. Путешествуй без границ.'
    },
    uz: {
      full: 'Xalqaro sayohat texnologiyalari platformasi',
      short: 'Sayohatchilar va mehmonxona hamkorlari uchun butun dunyo bo\'yicha mehmonxona bron qilish platformasi.',
      facts: [['Soha', 'TravelTech'], ['Bozorlar', 'O\'zbekiston, Dubay (BAA), Nigeriya'], ['Modellar', 'B2C va B2B']],
      blocks: [
        { p: 'TICKBRON — mehmonxonalarni butun dunyo bo\'ylab bron qilish va mehmondo\'stlik xizmatlari uchun raqamli platforma yaratishga qaratilgan xalqaro TravelTech tashabbusi. Biznesni rivojlantirish O\'zbekiston, Dubay (Birlashgan Arab Amirliklari) va Nigeriyada olib borilmoqda.' },
        { p: 'Loyiha sayohatchilar, mehmonxonalar va xalqaro biznes hamkorlarini qulay va texnologik bron qilish ekotizimida birlashtirishni maqsad qilgan.' },
        { h: 'Vizyon', p: 'Turar joyni bron qilishni osonlashtiradigan va xalqaro mehmondo\'stlik sohasini raqamli innovatsiyalar orqali birlashtiradigan, dunyo miqyosida tan olingan TravelTech platformasini yaratish.' },
        { h: 'Missiya', p: 'Qulay bron qilish yechimlari, mehmonxonalar bilan xalqaro hamkorlikni kengaytirish va jahon bozorlarida hamkorlik uchun yangi imkoniyatlar yaratish orqali sayohatni hammabop qilish.' },
        { h: 'Biznesni rivojlantirish', p: 'TICKBRON ikki strategik yo\'nalishga tayanadi: B2C va B2B. B2C modeli yakka sayohatchilar va xalqaro mehmonxona bronlariga qaratilgan. B2B modeli mehmonxonalar bilan hamkorlik, korporativ turar joy yechimlari va mehmondo\'stlik xizmatlarini tarqatishga qaratilgan.' },
        { h: 'Xalqaro mavjudlik va bozorlarni rivojlantirish', p: 'TICKBRON O\'zbekiston, Dubay (BAA) va Nigeriyada o\'z mavjudligini rivojlantirmoqda, shuningdek boshqa xalqaro bozorlar, xususan Yevropa, Osiyo, Afrika va Yaqin Sharqdagi imkoniyatlarni o\'rganmoqda.' },
        { h: 'Texnologiya va innovatsiya', p: 'TICKBRON samarali va kengaytiriladigan operatsion ekotizim yaratish uchun sun\'iy intellekt, ko\'p tilli mijozlarga yordam, biznes jarayonlarini avtomatlashtirish va CRM yechimlarini joriy etishni maqsad qilgan.' },
        { h: 'Uzoq muddatli maqsad', p: 'TICKBRON\'ni odamlarni, turar joy taqdim etuvchilarni va biznes imkoniyatlarini chegaralardan tashqarida bog\'laydigan, xalqaro miqyosda raqobatbardosh TravelTech brendiga aylantirish.' }
      ],
      tagline: 'Global fikrla. Dunyo bilan bog\'lan. Chegarasiz sayohat qil.'
    }
  },
  {
    id: 'lepos', name: 'FC LEPOS', logo: 'assets/lepos.jpg', fit: 'contain',
    en: {
      full: 'Football Club',
      short: 'Developing young talent and building competitive football teams.',
      facts: [['Sector', 'Sports'], ['Focus', 'Football development']],
      blocks: [
        { h: 'Overview', p: 'A football development initiative focused on nurturing young talent, building competitive football teams, fostering international partnerships, and creating opportunities for aspiring players through professional football development.' },
        { h: 'Focus areas', ul: ['Nurturing young talent', 'Building competitive football teams', 'Fostering international partnerships', 'Creating opportunities for aspiring players'] }
      ]
    },
    ru: {
      full: 'Футбольный клуб',
      short: 'Развитие молодых талантов и создание конкурентоспособных футбольных команд.',
      facts: [['Сфера', 'Спорт'], ['Направление', 'Развитие футбола']],
      blocks: [
        { h: 'Обзор', p: 'Инициатива по развитию футбола, направленная на воспитание молодых талантов, создание конкурентоспособных футбольных команд, развитие международного партнёрства и открытие возможностей для начинающих игроков через профессиональную футбольную подготовку.' },
        { h: 'Направления', ul: ['Воспитание молодых талантов', 'Создание конкурентоспособных футбольных команд', 'Развитие международного партнёрства', 'Возможности для начинающих игроков'] }
      ]
    },
    uz: {
      full: 'Futbol klubi',
      short: 'Yosh iste\'dodlarni rivojlantirish va raqobatbardosh futbol jamoalarini qurish.',
      facts: [['Soha', 'Sport'], ['Yo\'nalish', 'Futbolni rivojlantirish']],
      blocks: [
        { h: 'Umumiy ma\'lumot', p: 'Yosh iste\'dodlarni tarbiyalash, raqobatbardosh futbol jamoalarini qurish, xalqaro hamkorlikni rivojlantirish va professional futbol tayyorgarligi orqali umidli o\'yinchilar uchun imkoniyatlar yaratishga qaratilgan futbolni rivojlantirish tashabbusi.' },
        { h: 'Asosiy yo\'nalishlar', ul: ['Yosh iste\'dodlarni tarbiyalash', 'Raqobatbardosh futbol jamoalarini qurish', 'Xalqaro hamkorlikni rivojlantirish', 'Umidli o\'yinchilar uchun imkoniyatlar yaratish'] }
      ]
    }
  },
  {
    id: 'arf', name: 'ARF', logo: 'assets/arf.jpg', fit: 'contain',
    en: {
      full: 'Autonomous Response Force',
      short: 'AI-powered autonomous surveillance, target detection, recognition, tracking and intelligent threat response.',
      facts: [['Sector', 'Defense technology'], ['Approach', 'AI-powered, autonomous']],
      blocks: [
        { h: 'Overview', p: 'An advanced defense technology initiative focused on AI-powered autonomous surveillance, target detection, recognition, tracking, and intelligent threat response systems.' },
        { h: 'Focus areas', ul: ['Autonomous surveillance', 'Target detection and recognition', 'Tracking', 'Intelligent threat response'] }
      ]
    },
    ru: {
      full: 'Autonomous Response Force',
      short: 'Автономное наблюдение на основе ИИ, обнаружение, распознавание и сопровождение целей, интеллектуальное реагирование на угрозы.',
      facts: [['Сфера', 'Оборонные технологии'], ['Подход', 'Автономные системы на основе ИИ']],
      blocks: [
        { h: 'Обзор', p: 'Передовая оборонно-технологическая инициатива, сосредоточенная на автономном наблюдении на основе искусственного интеллекта, обнаружении, распознавании и сопровождении целей, а также на системах интеллектуального реагирования на угрозы.' },
        { h: 'Направления', ul: ['Автономное наблюдение', 'Обнаружение и распознавание целей', 'Сопровождение', 'Интеллектуальное реагирование на угрозы'] }
      ]
    },
    uz: {
      full: 'Autonomous Response Force',
      short: 'Sun\'iy intellektga asoslangan avtonom kuzatuv, nishonni aniqlash, tanish, kuzatib borish va tahdidga aqlli javob berish.',
      facts: [['Soha', 'Mudofaa texnologiyalari'], ['Yondashuv', 'Sun\'iy intellektga asoslangan avtonom tizimlar']],
      blocks: [
        { h: 'Umumiy ma\'lumot', p: 'Sun\'iy intellektga asoslangan avtonom kuzatuv, nishonni aniqlash, tanish va kuzatib borish hamda tahdidga aqlli javob berish tizimlariga qaratilgan ilg\'or mudofaa texnologiyalari tashabbusi.' },
        { h: 'Asosiy yo\'nalishlar', ul: ['Avtonom kuzatuv', 'Nishonni aniqlash va tanish', 'Kuzatib borish', 'Tahdidga aqlli javob berish'] }
      ]
    }
  },
  {
    id: 'agb', name: 'AGB', logo: 'assets/agb.jpg', bg: 'black',
    en: {
      full: 'Atabek Gold Brokerage',
      short: 'Gold sourcing and international trade, connecting global suppliers with emerging markets.',
      facts: [['Sector', 'Precious metals and commodities trading'], ['Focus', 'Gold']],
      blocks: [
        { h: 'Overview', p: 'A precious metals and commodities trading initiative focused on gold sourcing, international trade, strategic partnerships, and connecting global suppliers with emerging markets.' },
        { h: 'Focus areas', ul: ['Gold sourcing', 'International trade', 'Strategic partnerships', 'Connecting global suppliers with emerging markets'] }
      ]
    },
    ru: {
      full: 'Atabek Gold Brokerage',
      short: 'Поставки золота и международная торговля, связь мировых поставщиков с развивающимися рынками.',
      facts: [['Сфера', 'Торговля драгоценными металлами и сырьём'], ['Направление', 'Золото']],
      blocks: [
        { h: 'Обзор', p: 'Инициатива в сфере торговли драгоценными металлами и сырьевыми товарами: поиск и поставки золота, международная торговля, стратегическое партнёрство и связь мировых поставщиков с развивающимися рынками.' },
        { h: 'Направления', ul: ['Поиск и поставки золота', 'Международная торговля', 'Стратегическое партнёрство', 'Связь мировых поставщиков с развивающимися рынками'] }
      ]
    },
    uz: {
      full: 'Atabek Gold Brokerage',
      short: 'Oltin manbalarini topish va xalqaro savdo, global yetkazib beruvchilarni rivojlanayotgan bozorlar bilan bog\'lash.',
      facts: [['Soha', 'Qimmatbaho metallar va xomashyo savdosi'], ['Yo\'nalish', 'Oltin']],
      blocks: [
        { h: 'Umumiy ma\'lumot', p: 'Oltin manbalarini topish, xalqaro savdo, strategik hamkorlik va global yetkazib beruvchilarni rivojlanayotgan bozorlar bilan bog\'lashga qaratilgan qimmatbaho metallar va xomashyo savdosi tashabbusi.' },
        { h: 'Asosiy yo\'nalishlar', ul: ['Oltin manbalarini topish', 'Xalqaro savdo', 'Strategik hamkorlik', 'Global yetkazib beruvchilarni rivojlanayotgan bozorlar bilan bog\'lash'] }
      ]
    }
  },
  {
    id: 'shaf', name: 'SHAF', logo: 'assets/shaf.jpg', bg: 'black',
    en: {
      full: 'Shamshetovich Air Force',
      short: 'Unmanned aerial vehicles and advanced military drone solutions. Made in Uzbekistan.',
      facts: [['Sector', 'Aerospace and technology'], ['Origin', 'Made in Uzbekistan']],
      blocks: [
        { h: 'Overview', p: 'An aerospace and technology initiative focused on unmanned aerial vehicles (UAVs) and advanced military drone solutions.' },
        { h: 'Focus areas', ul: ['Unmanned aerial vehicles (UAVs)', 'Advanced military drone solutions'] }
      ]
    },
    ru: {
      full: 'Shamshetovich Air Force',
      short: 'Беспилотные летательные аппараты и современные военные дроны. Сделано в Узбекистане.',
      facts: [['Сфера', 'Аэрокосмос и технологии'], ['Происхождение', 'Сделано в Узбекистане']],
      blocks: [
        { h: 'Обзор', p: 'Аэрокосмическая и технологическая инициатива, сосредоточенная на беспилотных летательных аппаратах (БПЛА) и современных военных дронах.' },
        { h: 'Направления', ul: ['Беспилотные летательные аппараты (БПЛА)', 'Современные военные дроны'] }
      ]
    },
    uz: {
      full: 'Shamshetovich Air Force',
      short: 'Uchuvchisiz uchish apparatlari va ilg\'or harbiy dron yechimlari. O\'zbekistonda ishlab chiqarilgan.',
      facts: [['Soha', 'Aerokosmik va texnologiya'], ['Ishlab chiqarilgan joy', 'O\'zbekistonda ishlab chiqarilgan']],
      blocks: [
        { h: 'Umumiy ma\'lumot', p: 'Uchuvchisiz uchish apparatlari (UAV) va ilg\'or harbiy dron yechimlariga qaratilgan aerokosmik va texnologiya tashabbusi.' },
        { h: 'Asosiy yo\'nalishlar', ul: ['Uchuvchisiz uchish apparatlari (UAV)', 'Ilg\'or harbiy dron yechimlari'] }
      ]
    }
  }
];
// The order above is the order on the page (from the client's sketch).
