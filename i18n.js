// All site texts in three languages: en, ru, uz.
// To fix a translation, edit the text here. Project names and logos stay the same in every language.

const UI = {
  en: {
    pageTitle: 'Atabek Shamshetovich — Entrepreneur, CEO & Founder',
    pageDesc: 'Atabek Shamshetovich is an entrepreneur from Uzbekistan building ventures in travel technology, football, defense technology, gold trade and aerospace.',
    navProjects: 'Projects', navContact: 'Contact',
    role: 'Entrepreneur · CEO · Founder',
    tagline: 'Building businesses. Creating opportunities. Connecting markets.',
    quote: 'I welcome opportunities for cooperation and meaningful partnerships.',
    intro1: 'I am an entrepreneur from Uzbekistan with experience in business management, strategic development and international cooperation. My interests run through travel technology, sports, international trade, and aerospace and military innovation.',
    intro2: 'My vision is to build internationally connected businesses that create long-term value, encourage innovation and form meaningful partnerships across industries and markets.',
    btn: 'Explore my projects',
    projectsTitle: 'My projects', readMore: 'Read more',
    contactTitle: 'Contact me',
    close: 'Close', docsTitle: 'Documents', pdfOpen: 'Open presentation (PDF)', photosTitle: 'Photos', videosTitle: 'Videos', videoN: 'Video', chooseLang: 'Language', choosePhoto: 'Choose photo', photoN: 'Photo',
    carouselLabel: 'Photos of Atabek', home: 'Atabek Shamshetovich, home',
    alt1: 'Atabek in a black suit, seated in an office',
    alt2: 'Atabek in a black suit, standing in his office',
    alt3: 'Portrait of Atabek wearing glasses',
    logoOf: 'logo'
  },
  ru: {
    pageTitle: 'Атабек Шамшетович — предприниматель, CEO и основатель',
    pageDesc: 'Атабек Шамшетович — предприниматель из Узбекистана, развивающий проекты в сфере туристических технологий, футбола, оборонных технологий, торговли золотом и аэрокосмической отрасли.',
    navProjects: 'Проекты', navContact: 'Контакты',
    role: 'Предприниматель · CEO · Основатель',
    tagline: 'Создаю бизнесы. Открываю возможности. Соединяю рынки.',
    quote: 'Открыт к сотрудничеству и значимым партнёрствам.',
    intro1: 'Я предприниматель из Узбекистана с опытом в управлении бизнесом, стратегическом развитии и международном сотрудничестве. Мои интересы охватывают туристические технологии, спорт, международную торговлю, а также аэрокосмические и военные инновации.',
    intro2: 'Моя цель — создавать международно связанные бизнесы, которые формируют долгосрочную ценность, поддерживают инновации и выстраивают значимые партнёрства в разных отраслях и на разных рынках.',
    btn: 'Смотреть проекты',
    projectsTitle: 'Мои проекты', readMore: 'Подробнее',
    contactTitle: 'Связаться со мной',
    close: 'Закрыть', docsTitle: 'Документы', pdfOpen: 'Открыть презентацию (PDF)', photosTitle: 'Фото', videosTitle: 'Видео', videoN: 'Видео', chooseLang: 'Язык', choosePhoto: 'Выбрать фото', photoN: 'Фото',
    carouselLabel: 'Фотографии Атабека', home: 'Атабек Шамшетович, главная',
    alt1: 'Атабек в чёрном костюме, сидит в офисе',
    alt2: 'Атабек в чёрном костюме, стоит в своём кабинете',
    alt3: 'Портрет Атабека в очках',
    logoOf: 'логотип'
  },
  uz: {
    pageTitle: 'Atabek Shamshetovich — tadbirkor, CEO va asoschi',
    pageDesc: 'Atabek Shamshetovich — O\'zbekistonlik tadbirkor. Sayohat texnologiyalari, futbol, mudofaa texnologiyalari, oltin savdosi va aerokosmik sohalarida loyihalar quradi.',
    navProjects: 'Loyihalar', navContact: 'Aloqa',
    role: 'Tadbirkor · CEO · Asoschi',
    tagline: 'Biznes quraman. Imkoniyatlar yarataman. Bozorlarni bog\'layman.',
    quote: 'Hamkorlik va mazmunli sheriklik uchun imkoniyatlarga ochiqman.',
    intro1: 'Men O\'zbekistonlik tadbirkorman. Biznesni boshqarish, strategik rivojlantirish va xalqaro hamkorlik sohalarida tajribam bor. Qiziqishlarim sayohat texnologiyalari, sport, xalqaro savdo hamda aerokosmik va harbiy innovatsiyalarni qamrab oladi.',
    intro2: 'Maqsadim — uzoq muddatli qiymat yaratadigan, innovatsiyalarni rag\'batlantiradigan va turli soha hamda bozorlarda mazmunli hamkorliklar o\'rnatadigan, xalqaro miqyosda bog\'langan bizneslar qurish.',
    btn: 'Loyihalarimni ko\'rish',
    projectsTitle: 'Mening loyihalarim', readMore: 'Batafsil',
    contactTitle: 'Men bilan bog\'lanish',
    close: 'Yopish', docsTitle: 'Hujjatlar', pdfOpen: 'Taqdimotni ochish (PDF)', photosTitle: 'Suratlar', videosTitle: 'Videolar', videoN: 'Video', chooseLang: 'Til', choosePhoto: 'Rasmni tanlash', photoN: 'Rasm',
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
    media: { videos: [
      { src: 'media/tickbron-paris', ratio: '9/16', d: 6 }, { src: 'media/tickbron-booking', ratio: '9/16', d: 15 },
      { src: 'media/tickbron-italy', ratio: '9/16', d: 12 }, { src: 'media/tickbron-travel', ratio: '9/16', d: 20 }
    ] },
    en: {
      full: 'International TravelTech Platform',
      short: 'A global hotel booking platform for travellers and hospitality partners.',
      facts: [['Sector', 'TravelTech'], ['Markets', 'Uzbekistan, Dubai (UAE), Nigeria'], ['Models', 'B2C and B2B']],
      blocks: [
        { h: 'About us', p: 'TICKBRON is an international TravelTech platform designed to simplify hotel reservations and make accommodation accessible to travellers worldwide.' },
        { p: 'Our platform connects travellers with hotels and accommodation providers across international markets, offering a convenient and efficient booking experience.' },
        { p: 'Founded with an international vision, TICKBRON aims to bridge the gap between travellers and hospitality businesses through technology, accessibility, and global connectivity.' },
        { h: 'Our key business areas', ul: [
          'Hotel reservations: convenient access to hotel accommodation across different countries and destinations.',
          'International connectivity: connecting travellers and hospitality providers across global markets through one digital platform.',
          'Hospitality partnerships: building partnerships with hotels, accommodation providers, and travel industry professionals worldwide.',
          'Digital innovation: technology-driven solutions that improve the hotel booking experience and simplify travel planning.'
        ] },
        { h: 'Our vision', p: 'To become a recognised international TravelTech platform, making hotel reservations more accessible, convenient, and efficient for travellers worldwide.' },
        { p: 'We aim to build a connected global hospitality ecosystem through innovation, strategic partnerships, and continuous development.' },
        { h: 'Strategic partnerships and business development', p: 'TICKBRON welcomes cooperation with hotels, hospitality groups, travel agencies, technology providers, and strategic business partners interested in expanding their presence in the international travel market.' },
        { p: 'We believe in building long-term partnerships that create value for both businesses and travellers.' },
        { h: 'Future development', p: 'TICKBRON aims to continuously expand its international hotel network, strengthen its technological infrastructure, and introduce new digital solutions to enhance the global travel experience.' }
      ],
      tagline: 'Think Globally. Connect Internationally. Travel Without Boundaries.'
    },
    ru: {
      full: 'Международная TravelTech-платформа',
      short: 'Глобальная платформа бронирования отелей для путешественников и партнёров индустрии гостеприимства.',
      facts: [['Сфера', 'TravelTech'], ['Рынки', 'Узбекистан, Дубай (ОАЭ), Нигерия'], ['Модели', 'B2C и B2B']],
      blocks: [
        { h: 'О нас', p: 'TICKBRON — международная TravelTech-платформа, которая упрощает бронирование отелей и делает жильё доступным для путешественников по всему миру.' },
        { p: 'Наша платформа соединяет путешественников с отелями и поставщиками жилья на международных рынках и предлагает удобное и эффективное бронирование.' },
        { p: 'TICKBRON создан с международным видением: с помощью технологий, доступности и глобальной связанности мы сокращаем разрыв между путешественниками и гостиничным бизнесом.' },
        { h: 'Основные направления', ul: [
          'Бронирование отелей: удобный доступ к размещению в разных странах и направлениях.',
          'Международная связанность: объединяем путешественников и поставщиков услуг гостеприимства на мировых рынках в одной цифровой платформе.',
          'Партнёрства в сфере гостеприимства: выстраиваем партнёрские отношения с отелями, поставщиками жилья и профессионалами туристической индустрии по всему миру.',
          'Цифровые инновации: технологичные решения, которые улучшают бронирование отелей и упрощают планирование поездок.'
        ] },
        { h: 'Наше видение', p: 'Стать признанной международной TravelTech-платформой, которая делает бронирование отелей доступнее, удобнее и эффективнее для путешественников по всему миру.' },
        { p: 'Мы стремимся создать связанную глобальную экосистему гостеприимства на основе инноваций, стратегических партнёрств и постоянного развития.' },
        { h: 'Стратегические партнёрства и развитие бизнеса', p: 'TICKBRON открыт к сотрудничеству с отелями, гостиничными группами, туристическими агентствами, технологическими поставщиками и стратегическими бизнес-партнёрами, заинтересованными в расширении присутствия на международном туристическом рынке.' },
        { p: 'Мы верим в долгосрочные партнёрства, которые приносят пользу и бизнесу, и путешественникам.' },
        { h: 'Дальнейшее развитие', p: 'TICKBRON планирует постоянно расширять международную сеть отелей, укреплять технологическую инфраструктуру и запускать новые цифровые решения для улучшения мирового туристического опыта.' }
      ],
      tagline: 'Мысли глобально. Объединяй мир. Путешествуй без границ.'
    },
    uz: {
      full: 'Xalqaro TravelTech platformasi',
      short: 'Sayohatchilar va mehmonxona hamkorlari uchun butun dunyo bo\'yicha mehmonxona bron qilish platformasi.',
      facts: [['Soha', 'TravelTech'], ['Bozorlar', 'O\'zbekiston, Dubay (BAA), Nigeriya'], ['Modellar', 'B2C va B2B']],
      blocks: [
        { h: 'Biz haqimizda', p: 'TICKBRON — mehmonxonalarni bron qilishni osonlashtiradigan va turar joyni butun dunyo sayohatchilari uchun qulay qiladigan xalqaro TravelTech platformasi.' },
        { p: 'Platformamiz sayohatchilarni xalqaro bozorlardagi mehmonxonalar va turar joy taqdim etuvchilar bilan bog\'laydi va qulay hamda samarali bron qilish imkonini beradi.' },
        { p: 'TICKBRON xalqaro qarash bilan asos solingan: texnologiya, qulaylik va global bog\'lanish orqali sayohatchilar bilan mehmondo\'stlik biznesi o\'rtasidagi masofani qisqartiramiz.' },
        { h: 'Asosiy yo\'nalishlarimiz', ul: [
          'Mehmonxonalarni bron qilish: turli davlat va yo\'nalishlardagi mehmonxonalarga qulay kirish.',
          'Xalqaro bog\'lanish: sayohatchilar va mehmondo\'stlik xizmatlarini taqdim etuvchilarni global bozorlarda bitta raqamli platformada birlashtirish.',
          'Mehmondo\'stlik sohasidagi hamkorlik: butun dunyo bo\'ylab mehmonxonalar, turar joy taqdim etuvchilar va turizm sohasi mutaxassislari bilan hamkorlik o\'rnatish.',
          'Raqamli innovatsiyalar: mehmonxona bron qilishni yaxshilaydigan va sayohatni rejalashtirishni osonlashtiradigan texnologik yechimlar.'
        ] },
        { h: 'Bizning vizyonimiz', p: 'Butun dunyo sayohatchilari uchun mehmonxona bron qilishni qulayroq, osonroq va samaraliroq qiladigan, tan olingan xalqaro TravelTech platformasiga aylanish.' },
        { p: 'Innovatsiyalar, strategik hamkorlik va doimiy rivojlanish orqali o\'zaro bog\'langan global mehmondo\'stlik ekotizimini yaratishni maqsad qilganmiz.' },
        { h: 'Strategik hamkorlik va biznesni rivojlantirish', p: 'TICKBRON xalqaro sayohat bozorida o\'z o\'rnini kengaytirishdan manfaatdor mehmonxonalar, mehmonxona guruhlari, sayohat agentliklari, texnologiya yetkazib beruvchilar va strategik biznes hamkorlar bilan hamkorlikka ochiq.' },
        { p: 'Biz ham biznesga, ham sayohatchilarga qiymat yaratadigan uzoq muddatli hamkorlikka ishonamiz.' },
        { h: 'Kelgusi rivojlanish', p: 'TICKBRON xalqaro mehmonxonalar tarmog\'ini doimiy kengaytirish, texnologik infratuzilmasini mustahkamlash va global sayohat tajribasini yaxshilaydigan yangi raqamli yechimlarni joriy etishni maqsad qilgan.' }
      ],
      tagline: 'Global fikrla. Dunyo bilan bog\'lan. Chegarasiz sayohat qil.'
    }
  },
  {
    id: 'lepos', name: 'FC LEPOS', logo: 'assets/lepos.jpg', fit: 'contain',
    media: {
      photos: ['media/lepos-archive-1', 'media/lepos-archive-2', 'media/lepos-archive-3', 'media/lepos-archive-4'],
      videos: [{ src: 'media/lepos-call', ratio: '16/9', d: 43 }, { src: 'media/lepos-samson', ratio: '9/16', d: 41 }, { src: 'media/lepos-academy-1', ratio: '9/16', d: 18 }, { src: 'media/lepos-academy-2', ratio: '9/16', d: 19 }]
    },
    en: {
      full: 'International Football Scouting & Development',
      short: 'Football scouting, talent identification and player representation between Central Asia and Africa.',
      facts: [['Sector', 'Sports'], ['Based in', 'Nukus, Uzbekistan'], ['Focus', 'Scouting and player representation'], ['Partner', 'FC WUSU, Nigeria']],
      photosTitle: 'FC LEPOS archive 2018–2020',
      blocks: [
        { p: 'FC LEPOS is an international football development initiative based in Nukus, Uzbekistan, focused on football scouting, talent identification, player representation, and international sporting cooperation.' },
        { p: 'The project\'s international journey began in 2020 with a cooperation agreement with FC WUSU, a football club based in Nigeria. This agreement marked the beginning of international cooperation between Uzbekistan and Nigeria in the field of football.' },
        { h: 'International partnerships', p: 'FC LEPOS maintains a cooperation relationship with FC WUSU in Nigeria, developing connections with African football networks and exploring opportunities for international talent identification and player development.' },
        { p: 'The project focuses on building football connections between Central Asia and Africa, particularly through partnerships with Nigerian football organizations and emerging talent from other African countries.' },
        { h: 'Football scouting and player representation', p: 'At present, our primary activities are focused on international football scouting, identifying promising players, evaluating emerging talent, and developing opportunities for their potential participation in international football markets.' },
        { p: 'Alongside these activities, I am personally involved in the representation and promotion of football players, including:' },
        { ul: ['Bamigboye Samson, Nigerian football player.', 'Saiid Fofana, Ivorian football player.', 'Other emerging talents from African countries.'] },
        { h: 'Future development: establishing FC LEPOS', p: 'An important part of our long-term strategy is the establishment of a fully operational football club under the FC LEPOS name in Uzbekistan.' },
        { p: 'Preparations are currently underway for the future creation of the club, including the development of its international partnerships, scouting network, player recruitment structure, and organizational foundation.' },
        { p: 'Our ambition is to build an internationally connected football organization that brings together talented players from Africa and Central Asia, providing opportunities for professional development and international competition.' }
      ],
      tagline: 'Our mission: Discover Talent. Build Connections. Develop Football.'
    },
    ru: {
      full: 'Международный футбольный скаутинг и развитие',
      short: 'Футбольный скаутинг, поиск талантов и представление игроков между Центральной Азией и Африкой.',
      facts: [['Сфера', 'Спорт'], ['Расположение', 'Нукус, Узбекистан'], ['Направление', 'Скаутинг и представление игроков'], ['Партнёр', 'FC WUSU, Нигерия']],
      photosTitle: 'Архив FC LEPOS 2018–2020',
      blocks: [
        { p: 'FC LEPOS — международная инициатива по развитию футбола, расположенная в Нукусе (Узбекистан). Она занимается футбольным скаутингом, поиском талантов, представлением игроков и международным спортивным сотрудничеством.' },
        { p: 'Международный путь проекта начался в 2020 году с соглашения о сотрудничестве с FC WUSU — футбольным клубом из Нигерии. Это соглашение положило начало международному сотрудничеству Узбекистана и Нигерии в сфере футбола.' },
        { h: 'Международные партнёрства', p: 'FC LEPOS сотрудничает с FC WUSU в Нигерии, развивает связи с африканскими футбольными сетями и изучает возможности для международного поиска талантов и развития игроков.' },
        { p: 'Проект строит футбольные связи между Центральной Азией и Африкой, в первую очередь через партнёрство с нигерийскими футбольными организациями и молодыми талантами из других африканских стран.' },
        { h: 'Футбольный скаутинг и представление игроков', p: 'Сейчас наша основная деятельность — международный футбольный скаутинг: поиск перспективных игроков, оценка молодых талантов и создание возможностей для их выхода на международные футбольные рынки.' },
        { p: 'Кроме того, я лично занимаюсь представлением и продвижением футболистов, среди которых:' },
        { ul: ['Bamigboye Samson, нигерийский футболист.', 'Saiid Fofana, футболист из Кот-д\'Ивуара.', 'Другие молодые таланты из африканских стран.'] },
        { h: 'Дальнейшее развитие: создание FC LEPOS', p: 'Важная часть нашей долгосрочной стратегии — создание полноценного футбольного клуба под названием FC LEPOS в Узбекистане.' },
        { p: 'Сейчас ведётся подготовка к созданию клуба: развиваются международные партнёрства, скаутинговая сеть, система подбора игроков и организационная основа.' },
        { p: 'Наша цель — построить международно связанную футбольную организацию, которая объединит талантливых игроков из Африки и Центральной Азии и даст им возможности для профессионального роста и международных соревнований.' }
      ],
      tagline: 'Наша миссия: находить таланты, выстраивать связи, развивать футбол.'
    },
    uz: {
      full: 'Xalqaro futbol skautingi va rivojlantirish',
      short: 'Markaziy Osiyo va Afrika o\'rtasida futbol skautingi, iste\'dodlarni aniqlash va futbolchilar vakilligi.',
      facts: [['Soha', 'Sport'], ['Joylashuvi', 'Nukus, O\'zbekiston'], ['Yo\'nalish', 'Skauting va futbolchilar vakilligi'], ['Hamkor', 'FC WUSU, Nigeriya']],
      photosTitle: 'FC LEPOS arxivi 2018–2020',
      blocks: [
        { p: 'FC LEPOS — O\'zbekistonning Nukus shahrida joylashgan, futbol skautingi, iste\'dodlarni aniqlash, futbolchilar vakilligi va xalqaro sport hamkorligiga qaratilgan xalqaro futbolni rivojlantirish tashabbusi.' },
        { p: 'Loyihaning xalqaro yo\'li 2020-yilda Nigeriyadagi FC WUSU futbol klubi bilan hamkorlik kelishuvi bilan boshlandi. Bu kelishuv O\'zbekiston va Nigeriya o\'rtasida futbol sohasidagi xalqaro hamkorlikka asos soldi.' },
        { h: 'Xalqaro hamkorlik', p: 'FC LEPOS Nigeriyadagi FC WUSU bilan hamkorlik qiladi, Afrika futbol tarmoqlari bilan aloqalarni rivojlantiradi va iste\'dodlarni xalqaro miqyosda aniqlash hamda futbolchilarni rivojlantirish imkoniyatlarini o\'rganadi.' },
        { p: 'Loyiha Markaziy Osiyo va Afrika o\'rtasida futbol aloqalarini o\'rnatishga, ayniqsa Nigeriya futbol tashkilotlari va boshqa Afrika davlatlaridagi yosh iste\'dodlar bilan hamkorlikka e\'tibor qaratadi.' },
        { h: 'Futbol skautingi va futbolchilar vakilligi', p: 'Hozirgi vaqtda asosiy faoliyatimiz xalqaro futbol skautingiga qaratilgan: istiqbolli o\'yinchilarni topish, yosh iste\'dodlarni baholash va ularning xalqaro futbol bozorlarida ishtirok etishi uchun imkoniyatlar yaratish.' },
        { p: 'Shu bilan birga, men futbolchilarning vakilligi va targ\'ibotida shaxsan ishtirok etaman, jumladan:' },
        { ul: ['Bamigboye Samson, nigeriyalik futbolchi.', 'Saiid Fofana, Kot-d\'Ivuarlik futbolchi.', 'Afrika davlatlaridagi boshqa yosh iste\'dodlar.'] },
        { h: 'Kelgusi rivojlanish: FC LEPOS ni tashkil etish', p: 'Uzoq muddatli strategiyamizning muhim qismi — O\'zbekistonda FC LEPOS nomi ostida to\'laqonli futbol klubini tashkil etish.' },
        { p: 'Hozirda klubni yaratishga tayyorgarlik ko\'rilmoqda: xalqaro hamkorlik, skauting tarmog\'i, o\'yinchilarni jalb qilish tizimi va tashkiliy asos rivojlantirilmoqda.' },
        { p: 'Maqsadimiz — Afrika va Markaziy Osiyodan iste\'dodli futbolchilarni birlashtiradigan, ularga kasbiy rivojlanish va xalqaro musobaqalar uchun imkoniyat yaratadigan, xalqaro miqyosda bog\'langan futbol tashkilotini qurish.' }
      ],
      tagline: 'Missiyamiz: iste\'dodlarni kashf etish, aloqalarni qurish, futbolni rivojlantirish.'
    }
  },
  {
    id: 'arf', name: 'ARF', logo: 'assets/arf.jpg', fit: 'contain',
    media: {
      photos: ['media/arf-photo-1', 'media/arf-photo-2', 'media/arf-photo-3', 'media/arf-photo-4'],
      videos: [{ src: 'media/arf-promo-2', ratio: '16/9', d: 15 }, { src: 'media/arf-promo-1', ratio: '16/9', d: 8 }]
    },
    en: {
      full: 'Autonomous Robotics & Future Systems',
      short: 'DefenceTech and autonomous mobility: intelligent multi-sensor perception and robotic platforms for high-risk environments.',
      facts: [['Sector', 'DefenceTech and autonomous mobility'], ['Core', 'AI, computer vision, sensor fusion'], ['Principle', 'Force preservation']],
      blocks: [
        { h: 'Executive overview', p: 'ARF (Autonomous Robotics & Future Systems) is a next-generation DefenceTech and autonomous mobility initiative engineering intelligent, multi-sensor perception and robotic platforms for high-risk operational environments. Operating at the convergence of Artificial Intelligence (AI), Autonomous Robotics, Computer Vision, Multi-Spectral Sensor Fusion, and Autonomous Mobility, ARF is designed to transform how defense forces, border agencies, and critical infrastructure operators conduct persistent surveillance, reconnaissance, and logistical operations.' },
        { p: 'The foundational strategic mandate of ARF is force preservation: decoupling human operators from direct exposure to hazardous zones through remote supervision, continuous automated monitoring, and modular robotic deployment, reducing operational attrition, minimizing human risk, and saving lives.' },
        { h: 'Technological vision and core architecture', p: 'ARF\'s long-term engineering vision centers on a unified, hardware-agnostic autonomy stack capable of real-time environmental perception, edge-processed situational awareness, and adaptive decision support in GPS-denied or communications-contested environments.' },
        { ul: [
          'Multi-spectral perception and computer vision: deep-learning neural networks optimized for low-latency edge inference, enabling real-time object detection, multi-class recognition, behavioral classification, and persistent multi-target tracking across dynamic terrain.',
          '24/7 all-weather and nighttime operation: uncooled and cooled long-wave and mid-wave infrared (LWIR/MWIR) thermal imaging, low-light CMOS sensors, and LiDAR/radar arrays for uninterrupted visibility in darkness, adverse weather, and visually degraded environments (dust, smoke, fog).',
          'Modular payload and platform agnosticism: a scalable, retrofit-ready architectural suite designed for integration onto commercial off-the-shelf (COTS) tactical platforms, such as Toyota utility and off-road chassis, as well as armored transport vehicles, unmanned ground vehicles (UGVs), and stationary observation towers.',
          'Human-on-the-loop command and control (C2): built around remote human supervision and encrypted telemetry. Operators keep full situational oversight from protected command posts, receiving prioritized threat alerts and telemetry feeds without physical exposure to forward perimeters.'
        ] },
        { h: 'Strategic use cases and operational applications', ul: [
          'Border surveillance and sovereign perimeter security: autonomous, continuous monitoring of remote, rugged, or extended border corridors, detecting unauthorized crossings, vehicle movements, and anomalous activity day and night without constant forward-deployed patrols.',
          'Critical infrastructure protection: persistent perimeter defense and rapid anomaly verification for energy facilities, telecommunications hubs, transport corridors, and defense installations.',
          'Tactical reconnaissance and force protection: forward-deployed mobile sensor nodes on light tactical vehicles, providing early warning and real-time awareness ahead of manned convoys.',
          'Autonomous and semi-autonomous military logistics: tele-operated and supervised autonomous convoy support for resupply missions across high-threat routes, reducing personnel exposure to ambushes and hazardous terrain.'
        ] }
      ]
    },
    ru: {
      full: 'Autonomous Robotics & Future Systems',
      short: 'DefenceTech и автономная мобильность: интеллектуальное мультисенсорное восприятие и роботизированные платформы для среды повышенного риска.',
      facts: [['Сфера', 'DefenceTech и автономная мобильность'], ['Основа', 'ИИ, компьютерное зрение, слияние данных датчиков'], ['Принцип', 'Сохранение личного состава']],
      blocks: [
        { h: 'Общий обзор', p: 'ARF (Autonomous Robotics & Future Systems) — инициатива нового поколения в сфере DefenceTech и автономной мобильности: разработка интеллектуальных мультисенсорных систем восприятия и роботизированных платформ для операций в условиях высокого риска. Работая на стыке искусственного интеллекта, автономной робототехники, компьютерного зрения, мультиспектрального слияния данных датчиков и автономной мобильности, ARF меняет подход оборонных структур, пограничных служб и операторов критической инфраструктуры к постоянному наблюдению, разведке и логистике.' },
        { p: 'Главная стратегическая задача ARF — сохранение личного состава: вывод человека из опасных зон за счёт дистанционного контроля, непрерывного автоматического мониторинга и модульного роботизированного развёртывания. Это снижает потери, уменьшает риск для людей и спасает жизни.' },
        { h: 'Технологическое видение и базовая архитектура', p: 'Долгосрочная инженерная цель ARF — единая платформа автономности, не привязанная к конкретному оборудованию, которая обеспечивает восприятие окружающей среды в реальном времени, оценку обстановки на самом устройстве и адаптивную поддержку решений там, где нет GPS или связь подавлена.' },
        { ul: [
          'Мультиспектральное восприятие и компьютерное зрение: нейронные сети глубокого обучения, оптимизированные для вывода с минимальной задержкой на самом устройстве. Они обнаруживают объекты, распознают несколько классов, классифицируют поведение и устойчиво сопровождают множество целей на сложной местности.',
          'Работа 24/7 в любую погоду и ночью: неохлаждаемые и охлаждаемые длинноволновые и средневолновые инфракрасные (LWIR/MWIR) тепловизоры, CMOS-датчики для слабого освещения, массивы LiDAR и радаров — для непрерывной видимости в темноте, при плохой погоде и сниженной видимости (пыль, дым, туман).',
          'Модульная нагрузка и независимость от платформы: масштабируемый набор, пригодный для установки на серийные тактические платформы (COTS), такие как внедорожные шасси Toyota, а также на бронированный транспорт, наземные беспилотные аппараты (UGV) и стационарные наблюдательные вышки.',
          'Управление с человеком в контуре (Human-on-the-Loop, C2): удалённый контроль оператора и шифрованная телеметрия. Операторы сохраняют полную картину обстановки из защищённых командных пунктов, получают приоритетные оповещения об угрозах и данные телеметрии, не находясь на передовых рубежах.'
        ] },
        { h: 'Стратегические сценарии применения', ul: [
          'Наблюдение за границей и охрана периметра государства: автономный непрерывный мониторинг удалённых, труднопроходимых и протяжённых участков границы; обнаружение незаконных пересечений, перемещения транспорта и необычной активности днём и ночью без постоянных передовых патрулей.',
          'Защита критической инфраструктуры: постоянная охрана периметра и быстрая проверка аномалий на энергетических объектах, узлах связи, транспортных коридорах и оборонных объектах.',
          'Тактическая разведка и защита сил: передовые мобильные сенсорные узлы на лёгких тактических автомобилях для раннего предупреждения и видения обстановки в реальном времени перед пилотируемыми колоннами.',
          'Автономная и полуавтономная военная логистика: дистанционно управляемое и контролируемое автономное сопровождение колонн снабжения на маршрутах с высокой угрозой, снижающее риск засад и воздействия опасной местности на персонал.'
        ] }
      ]
    },
    uz: {
      full: 'Autonomous Robotics & Future Systems',
      short: 'DefenceTech va avtonom harakatlanish: xavfi yuqori muhitlar uchun aqlli ko\'p sensorli idrok va robot platformalari.',
      facts: [['Soha', 'DefenceTech va avtonom harakatlanish'], ['Asos', 'Sun\'iy intellekt, kompyuter ko\'rishi, sensorlar integratsiyasi'], ['Tamoyil', 'Shaxsiy tarkibni saqlash']],
      blocks: [
        { h: 'Umumiy ko\'rinish', p: 'ARF (Autonomous Robotics & Future Systems) — xavfi yuqori operatsion muhitlar uchun aqlli ko\'p sensorli idrok tizimlari va robot platformalarini ishlab chiqadigan yangi avlod DefenceTech va avtonom harakatlanish tashabbusi. Sun\'iy intellekt, avtonom robototexnika, kompyuter ko\'rishi, ko\'p spektrli sensorlar integratsiyasi va avtonom harakatlanish tutashgan nuqtada ishlab, ARF mudofaa kuchlari, chegara xizmatlari va muhim infratuzilma operatorlarining doimiy kuzatuv, razvedka va logistika ishlarini o\'zgartirishni maqsad qilgan.' },
        { p: 'ARFning asosiy strategik vazifasi — shaxsiy tarkibni saqlash: masofadan nazorat, uzluksiz avtomatik monitoring va modulli robot joylashtirish orqali odamni xavfli hududlardan chiqarish. Bu yo\'qotishlarni kamaytiradi, odamlar uchun xavfni pasaytiradi va jonlarni saqlab qoladi.' },
        { h: 'Texnologik vizyon va asosiy arxitektura', p: 'ARFning uzoq muddatli muhandislik maqsadi — GPS bo\'lmagan yoki aloqa bostirilgan muhitlarda atrof-muhitni real vaqtda idrok etish, vaziyatni qurilmaning o\'zida baholash va moslashuvchan qaror qabul qilishni qo\'llab-quvvatlash imkonini beradigan, muayyan uskunaga bog\'lanmagan yagona avtonomiya platformasi.' },
        { ul: [
          'Ko\'p spektrli idrok va kompyuter ko\'rishi: qurilmaning o\'zida kam kechikish bilan ishlashga moslashtirilgan chuqur o\'rganish neyron tarmoqlari. Ular obyektlarni real vaqtda aniqlaydi, bir necha sinfni taniydi, xatti-harakatni tasniflaydi va murakkab relyefda ko\'p nishonni barqaror kuzatib boradi.',
          '24/7 har qanday ob-havoda va tunda ishlash: sovutilmagan va sovutilgan uzun to\'lqinli hamda o\'rta to\'lqinli infraqizil (LWIR/MWIR) termal tasvir, kam yorug\'likka mo\'ljallangan CMOS sensorlar, LiDAR va radar massivlari — qorong\'ulikda, yomon ob-havoda va ko\'rinish yomonlashganda (chang, tutun, tuman) uzluksiz ko\'rinish uchun.',
          'Modulli yuklama va platformadan mustaqillik: seriyali taktik platformalarga (COTS), masalan Toyota yengil yo\'l-yurish shassilariga, shuningdek zirhli transportga, yerdagi uchuvchisiz apparatlarga (UGV) va statsionar kuzatuv minoralariga o\'rnatishga mo\'ljallangan kengaytiriladigan to\'plam.',
          'Odam nazoratidagi boshqaruv (Human-on-the-Loop, C2): operator masofadan nazorat qiladi, telemetriya shifrlangan. Operatorlar himoyalangan qo\'mondonlik punktlaridan vaziyatni to\'liq ko\'rib turadi, ustuvor tahdid signallari va telemetriya ma\'lumotlarini oldingi chegaralarda bo\'lmasdan oladi.'
        ] },
        { h: 'Strategik qo\'llash holatlari', ul: [
          'Chegarani kuzatish va davlat perimetrini himoya qilish: olis, qiyin va uzun chegara yo\'laklarini avtonom va uzluksiz monitoring qilish; ruxsatsiz kesib o\'tish, transport harakati va g\'ayrioddiy faoliyatni kechayu kunduz doimiy oldingi patrullarsiz aniqlash.',
          'Muhim infratuzilmani himoya qilish: energetika obyektlari, aloqa tugunlari, transport yo\'laklari va mudofaa obyektlarining perimetrini doimiy himoya qilish va g\'ayritabiiy holatlarni tez tekshirish.',
          'Taktik razvedka va kuchlarni himoya qilish: odamlar boshqaradigan kolonnalar oldida erta ogohlantirish va vaziyatni real vaqtda ko\'rsatish uchun yengil taktik mashinalardagi oldingi mobil sensor tugunlari.',
          'Avtonom va yarim avtonom harbiy logistika: yuqori xavfli yo\'llarda ta\'minot kolonnalarini masofadan boshqariladigan va nazorat qilinadigan avtonom kuzatib borish, shaxsiy tarkibning pistirma va xavfli hududlardan zarar ko\'rish xavfini kamaytiradi.'
        ] }
      ]
    }
  },
  {
    id: 'agb', name: 'AGB', logo: 'assets/agb.jpg', bg: 'black',
    media: {
      photos: ['media/agb-poster'],
      videos: [{ src: 'media/agb-intro', ratio: '16/9', d: 11 }, { src: 'media/agb-africa', ratio: '9/16', d: 25 }]
    },
    en: {
      full: 'Atabek Gold Brokerage',
      short: 'Sourcing, trading and supplying gold and other precious metals for businesses and individuals.',
      facts: [['Sector', 'Precious metals trading'], ['Markets', 'B2B and B2C'], ['Next step', 'Jewellery manufacturing']],
      blocks: [
        { h: 'About us', p: 'AGB (Atabek Gold Brokerage) is a precious metals brokerage initiative focused on sourcing, trading, and supplying precious metals to both Business-to-Business (B2B) and Business-to-Consumer (B2C) markets.' },
        { p: 'Our business model is built around connecting suppliers, buyers, and strategic partners through reliable sourcing channels and international trade opportunities.' },
        { p: 'AGB aims to facilitate the supply of gold and other precious metals, serving individual clients, businesses, and institutional customers.' },
        { h: 'Our key business areas', ul: [
          'B2B trading: sourcing and supplying precious metals to companies, institutions, and business partners.',
          'B2C services: giving individual customers access to precious metals through dedicated supply channels.',
          'International trade: developing international sourcing and supply networks to connect markets and create new business opportunities.',
          'Strategic partnerships: building long-term relationships with suppliers, buyers, investors, and institutional partners.'
        ] },
        { h: 'Future development: jewellery manufacturing', p: 'As part of our long-term development strategy, AGB plans to expand into the jewellery industry by establishing its own jewellery manufacturing operations.' },
        { p: 'Our vision is to create high-quality jewellery using precious metals and gemstones, combining refined design, craftsmanship, and international market standards.' },
        { p: 'This expansion will allow AGB to move beyond precious metals trading and establish a presence in the broader luxury goods and jewellery market.' },
        { h: 'Strategic partnerships and business development', p: 'AGB welcomes strategic cooperation with investors, business groups, and institutional partners interested in developing international precious metals trading and future jewellery manufacturing opportunities.' },
        { p: 'We welcome discussions with parties who share our long-term vision and are interested in building mutually beneficial business relationships.' },
        { h: 'Our vision', p: 'To establish AGB as a trusted international company in the precious metals industry, connecting markets, developing sustainable business opportunities, and expanding into jewellery manufacturing through transparency, reliability, and strategic cooperation.' }
      ],
      tagline: 'Trust. Quality. Global Reach.'
    },
    ru: {
      full: 'Atabek Gold Brokerage',
      short: 'Поиск, торговля и поставки золота и других драгоценных металлов для бизнеса и частных клиентов.',
      facts: [['Сфера', 'Торговля драгоценными металлами'], ['Рынки', 'B2B и B2C'], ['Следующий шаг', 'Производство ювелирных изделий']],
      blocks: [
        { h: 'О нас', p: 'AGB (Atabek Gold Brokerage) — брокерская инициатива в сфере драгоценных металлов: поиск, торговля и поставки драгоценных металлов как для бизнеса (B2B), так и для частных клиентов (B2C).' },
        { p: 'Наша бизнес-модель строится на соединении поставщиков, покупателей и стратегических партнёров через надёжные каналы поставок и возможности международной торговли.' },
        { p: 'AGB стремится упростить поставки золота и других драгоценных металлов для частных клиентов, компаний и институциональных заказчиков.' },
        { h: 'Основные направления', ul: [
          'B2B-торговля: поиск и поставки драгоценных металлов компаниям, организациям и деловым партнёрам.',
          'B2C-услуги: доступ к драгоценным металлам для частных клиентов через специальные каналы поставок.',
          'Международная торговля: развитие международных сетей поиска и поставок, которые соединяют рынки и создают новые деловые возможности.',
          'Стратегические партнёрства: долгосрочные отношения с поставщиками, покупателями, инвесторами и институциональными партнёрами.'
        ] },
        { h: 'Дальнейшее развитие: ювелирное производство', p: 'В рамках долгосрочной стратегии AGB планирует выйти в ювелирную отрасль и создать собственное ювелирное производство.' },
        { p: 'Наша цель — создавать ювелирные изделия высокого качества из драгоценных металлов и камней, соединяя продуманный дизайн, мастерство и международные стандарты рынка.' },
        { p: 'Это расширение позволит AGB выйти за рамки торговли драгоценными металлами и занять место на более широком рынке предметов роскоши и ювелирных изделий.' },
        { h: 'Стратегические партнёрства и развитие бизнеса', p: 'AGB открыт к стратегическому сотрудничеству с инвесторами, бизнес-группами и институциональными партнёрами, заинтересованными в развитии международной торговли драгоценными металлами и будущего ювелирного производства.' },
        { p: 'Мы готовы к разговору с теми, кто разделяет наше долгосрочное видение и хочет строить взаимовыгодные деловые отношения.' },
        { h: 'Наше видение', p: 'Сделать AGB надёжной международной компанией в отрасли драгоценных металлов: соединять рынки, развивать устойчивые деловые возможности и выйти в ювелирное производство на основе прозрачности, надёжности и стратегического сотрудничества.' }
      ],
      tagline: 'Доверие. Качество. Глобальный охват.'
    },
    uz: {
      full: 'Atabek Gold Brokerage',
      short: 'Biznes va yakka mijozlar uchun oltin va boshqa qimmatbaho metallarni topish, savdo qilish va yetkazib berish.',
      facts: [['Soha', 'Qimmatbaho metallar savdosi'], ['Bozorlar', 'B2B va B2C'], ['Keyingi qadam', 'Zargarlik buyumlari ishlab chiqarish']],
      blocks: [
        { h: 'Biz haqimizda', p: 'AGB (Atabek Gold Brokerage) — qimmatbaho metallarni topish, savdo qilish va ularni biznes (B2B) hamda yakka mijozlar (B2C) bozoriga yetkazib berishga qaratilgan brokerlik tashabbusi.' },
        { p: 'Biznes modelimiz yetkazib beruvchilar, xaridorlar va strategik hamkorlarni ishonchli manbalar va xalqaro savdo imkoniyatlari orqali bog\'lashga asoslangan.' },
        { p: 'AGB oltin va boshqa qimmatbaho metallarni yakka mijozlar, kompaniyalar va institutsional buyurtmachilarga yetkazib berishni osonlashtirishni maqsad qilgan.' },
        { h: 'Asosiy yo\'nalishlarimiz', ul: [
          'B2B savdo: kompaniyalar, tashkilotlar va biznes hamkorlarga qimmatbaho metallarni topish va yetkazib berish.',
          'B2C xizmatlar: yakka mijozlarga maxsus yetkazib berish kanallari orqali qimmatbaho metallardan foydalanish imkonini berish.',
          'Xalqaro savdo: bozorlarni bog\'laydigan va yangi biznes imkoniyatlarini yaratadigan xalqaro manba va yetkazib berish tarmoqlarini rivojlantirish.',
          'Strategik hamkorlik: yetkazib beruvchilar, xaridorlar, investorlar va institutsional hamkorlar bilan uzoq muddatli munosabatlar qurish.'
        ] },
        { h: 'Kelgusi rivojlanish: zargarlik buyumlari ishlab chiqarish', p: 'Uzoq muddatli rivojlanish strategiyasi doirasida AGB zargarlik sohasiga kirishni va o\'z zargarlik ishlab chiqarishini yo\'lga qo\'yishni rejalashtirmoqda.' },
        { p: 'Maqsadimiz — nafis dizayn, mahorat va xalqaro bozor standartlarini birlashtirib, qimmatbaho metallar va qimmatbaho toshlardan yuqori sifatli zargarlik buyumlari yaratish.' },
        { p: 'Bu kengayish AGB ga faqat qimmatbaho metallar savdosi bilan cheklanmasdan, hashamatli buyumlar va zargarlik bozorida o\'z o\'rnini egallash imkonini beradi.' },
        { h: 'Strategik hamkorlik va biznesni rivojlantirish', p: 'AGB qimmatbaho metallar bilan xalqaro savdoni va kelgusidagi zargarlik ishlab chiqarishini rivojlantirishdan manfaatdor investorlar, biznes guruhlar va institutsional hamkorlar bilan strategik hamkorlikka ochiq.' },
        { p: 'Biz uzoq muddatli qarashlarimizni baham ko\'radigan va o\'zaro manfaatli biznes munosabatlarini qurishni istagan tomonlar bilan muloqotga tayyormiz.' },
        { h: 'Bizning vizyonimiz', p: 'AGB ni qimmatbaho metallar sohasida ishonchli xalqaro kompaniyaga aylantirish: shaffoflik, ishonchlilik va strategik hamkorlik orqali bozorlarni bog\'lash, barqaror biznes imkoniyatlarini rivojlantirish va zargarlik ishlab chiqarishiga kengayish.' }
      ],
      tagline: 'Ishonch. Sifat. Global qamrov.'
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
        { h: 'Focus areas', ul: ['Unmanned aerial vehicles (UAVs)', 'Advanced military drone solutions'] },
        { h: 'Investment and cooperation', p: 'SHAF is open to discussions with potential investors interested in supporting the project\'s realization and further development. Investment opportunities, financial requirements, and possible cooperation structures will be considered individually during direct business negotiations.' }
      ]
    },
    ru: {
      full: 'Shamshetovich Air Force',
      short: 'Беспилотные летательные аппараты и современные военные дроны. Сделано в Узбекистане.',
      facts: [['Сфера', 'Аэрокосмос и технологии'], ['Происхождение', 'Сделано в Узбекистане']],
      blocks: [
        { h: 'Обзор', p: 'Аэрокосмическая и технологическая инициатива, сосредоточенная на беспилотных летательных аппаратах (БПЛА) и современных военных дронах.' },
        { h: 'Направления', ul: ['Беспилотные летательные аппараты (БПЛА)', 'Современные военные дроны'] },
        { h: 'Инвестиции и сотрудничество', p: 'SHAF открыт к обсуждению с потенциальными инвесторами, заинтересованными в поддержке реализации и дальнейшего развития проекта. Возможности инвестирования, финансовые потребности и возможные формы сотрудничества рассматриваются индивидуально в ходе прямых деловых переговоров.' }
      ]
    },
    uz: {
      full: 'Shamshetovich Air Force',
      short: 'Uchuvchisiz uchish apparatlari va ilg\'or harbiy dron yechimlari. O\'zbekistonda ishlab chiqarilgan.',
      facts: [['Soha', 'Aerokosmik va texnologiya'], ['Ishlab chiqarilgan joy', 'O\'zbekistonda ishlab chiqarilgan']],
      blocks: [
        { h: 'Umumiy ma\'lumot', p: 'Uchuvchisiz uchish apparatlari (UAV) va ilg\'or harbiy dron yechimlariga qaratilgan aerokosmik va texnologiya tashabbusi.' },
        { h: 'Asosiy yo\'nalishlar', ul: ['Uchuvchisiz uchish apparatlari (UAV)', 'Ilg\'or harbiy dron yechimlari'] },
        { h: 'Investitsiya va hamkorlik', p: 'SHAF loyihani amalga oshirish va keyingi rivojlantirishni qo\'llab-quvvatlashdan manfaatdor potensial investorlar bilan muzokaralarga ochiq. Investitsiya imkoniyatlari, moliyaviy ehtiyojlar va hamkorlikning mumkin bo\'lgan shakllari to\'g\'ridan-to\'g\'ri biznes muzokaralarida har bir holat uchun alohida ko\'rib chiqiladi.' }
      ]
    }
  }
];
// The order above is the order on the page (from the client's sketch).
