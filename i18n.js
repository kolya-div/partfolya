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
    close: 'Close', photosTitle: 'Photos', videosTitle: 'Videos', videoN: 'Video', chooseLang: 'Language', choosePhoto: 'Choose photo', photoN: 'Photo',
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
    close: 'Закрыть', photosTitle: 'Фото', videosTitle: 'Видео', videoN: 'Видео', chooseLang: 'Язык', choosePhoto: 'Выбрать фото', photoN: 'Фото',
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
    close: 'Yopish', photosTitle: 'Suratlar', videosTitle: 'Videolar', videoN: 'Video', chooseLang: 'Til', choosePhoto: 'Rasmni tanlash', photoN: 'Rasm',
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
