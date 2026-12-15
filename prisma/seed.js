import { prisma } from '../src/db.js';

const time = (hhmm) => new Date(`1970-01-01T${hhmm}:00Z`);

const categories = [
  { slug: 'therapy', name: 'Терапія', sortOrder: 1 },
  { slug: 'orthodontics', name: 'Ортодонтія', sortOrder: 2 },
  { slug: 'implantology', name: 'Імплантація та хірургія', sortOrder: 3 },
  { slug: 'aesthetic', name: 'Естетична стоматологія', sortOrder: 4 },
  { slug: 'prosthetics', name: 'Протезування', sortOrder: 5 },
  { slug: 'hygiene', name: 'Гігієна та профілактика', sortOrder: 6 },
  { slug: 'diagnostics', name: 'Діагностика', sortOrder: 7 },
  { slug: 'pediatric', name: 'Дитяча стоматологія', sortOrder: 8 },
];

const specializations = [
  { slug: 'therapy', name: 'Терапія' },
  { slug: 'orthodontics', name: 'Ортодонтія' },
  { slug: 'implantology', name: 'Імплантологія' },
  { slug: 'surgery', name: 'Хірургія' },
  { slug: 'aesthetic', name: 'Естетична стоматологія' },
  { slug: 'prosthetics', name: 'Ортопедія' },
  { slug: 'hygiene', name: 'Гігієна' },
  { slug: 'endodontics', name: 'Ендодонтія' },
  { slug: 'periodontics', name: 'Пародонтологія' },
  { slug: 'pediatric', name: 'Дитяча стоматологія' },
];

const services = [
  {
    slug: 'implantation',
    category: 'implantology',
    title: 'Імплантація зубів',
    breadcrumbTitle: null,
    navTitle: null,
    menuTitle: null,
    footerTitle: null,
    pageTitle: 'Імплантація зубів у Вінниці',
    introTitle: 'Сучасна імплантація з 3D-плануванням',
    shortDescription: 'Відновлюємо втрачені зуби за індивідуальним планом лікування.',
    description: [
      'Імплантація допомагає відновити втрачений зуб без обточування сусідніх. Імплант замінює корінь зуба та слугує опорою для коронки. Ми підбираємо рішення індивідуально: враховуємо стан кісткової тканини, прикус і ваші побажання до майбутньої усмішки.',
      'Перед процедурою лікар проводить огляд і 3D-діагностику, щоб оцінити анатомію щелепи та спланувати положення імпланта. Місцева анестезія допомагає контролювати біль, а після втручання ви отримуєте рекомендації з догляду й графік контрольних оглядів. Можливість імплантації та строки відновлення визначаємо після консультації.',
    ].join('\n\n'),
    indications: ['Відсутність одного або кількох зубів', 'Рухомі знімні протези', 'Потреба зберегти сусідні зуби без обточування'],
    contraindications: ['Некомпенсований цукровий діабет', 'Важкі захворювання крові', 'Вагітність', 'Активний пародонтит до лікування'],
    included: ['Консультація хірурга-імплантолога', 'КТ та цифрове планування', 'Встановлення імпланта', 'Контрольні огляди'],
    imageUrl: '/img/services/implantation.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 1,
    stagesTitle: 'Етапи проведення процедури',
    pricesTitle: 'Вартість послуг з імплантації',
    priceNote: null,
    images: [
      ['/img/services/implantation-1.webp', '3D-моделювання майбутньої усмішки'],
      ['/img/services/implantation-2.webp', 'Високоточне встановлення імпланта'],
    ],
    stages: [
      ['3D', "1. Комп'ютерна 3D-діагностика", 'Оцінюємо кісткову тканину та анатомічні особливості щелепи.'],
      ['CAD', '2. Цифрове планування', 'Визначаємо положення імпланта та плануємо майбутню коронку.'],
      ['+', '3. Безболісна імплантація', 'Встановлюємо імплант із місцевою анестезією та контролем комфорту.'],
      ['Zr', '4. Встановлення цирконієвої коронки', 'Після приживлення імпланта відновлюємо форму та функцію зуба.'],
    ],
    procedures: [
      ['Консультація хірурга-імплантолога та складання плану', 0, false, 30, null],
      ["Комп'ютерна 3D-томографія (КТ) двох щелеп", 850, false, 15, null, 'diagnostics'],
      ['Встановлення зубного імпланта (Швейцарія / Корея)', 14500, true, 60, 90],
      ['Індивідуальна коронка з діоксиду цирконію', 9800, false, 60, null, 'prosthetics'],
    ],
  },
  {
    slug: 'caries-treatment',
    category: 'therapy',
    title: 'Лікування карієсу та каналів',
    breadcrumbTitle: null,
    navTitle: null,
    menuTitle: 'Лікування та реставрація',
    footerTitle: 'Лікування та реставрація',
    pageTitle: 'Лікування карієсу та зубних каналів у Вінниці',
    introTitle: 'Точне лікування зубів під дентальним мікроскопом',
    shortDescription: 'Дбайливо лікуємо зуби та зберігаємо здоров’я вашої усмішки.',
    description: [
      'Наша мета — зберегти власний зуб, коли це можливо. Дентальний мікроскоп допомагає лікарю роздивитися дрібні деталі кореневих каналів і точніше очистити та запломбувати їх.',
      'Перед процедурою підбираємо місцеве знеболення. Комп’ютерна система контролює швидкість подавання анестетика, щоб зменшити дискомфорт. Для естетичної реставрації добираємо відтінок фотополімеру й відновлюємо природну форму зуба.',
    ].join('\n\n'),
    indications: ['Карієс будь-якої глибини', 'Сколи та тріщини емалі', 'Заміна старих пломб'],
    contraindications: ['Алергія на компоненти матеріалу'],
    included: ['Анестезія', 'Ізоляція коффердамом', 'Пломба зі світлового композиту', 'Полірування'],
    imageUrl: '/img/services/caries-treatment.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 2,
    stagesTitle: 'Етапи проведення лікування',
    pricesTitle: 'Вартість лікування карієсу та каналів',
    priceNote: 'Остаточну вартість визначають після огляду та діагностики.',
    images: [
      [null, 'Лікування під мікроскопом'],
      [null, 'Естетична реставрація зуба'],
    ],
    stages: [
      ['1.', 'Точна рентген-діагностика та огляд', 'Лікар оглядає зуб, оцінює знімок і пояснює, яке лікування потрібне.'],
      ['2.', "Безболісна комп'ютерна анестезія", 'Підбираємо місцевий анестетик і перевіряємо його дію до початку процедури.'],
      ['3.', 'Очищення та пломбування каналів під мікроскопом', 'Під збільшенням очищаємо, дезінфікуємо й герметично заповнюємо канали.'],
      ['4.', 'Анатомічна реставрація коронки зуба', 'Відновлюємо форму й контакт із сусідніми зубами та перевіряємо прикус.'],
    ],
    procedures: [
      ['Консультація стоматолога-терапевта', 700, false, null, null],
      ['Лікування поверхневого карієсу з фотополімерною пломбою', 1450, true, null, null],
      ['Ендодонтичне лікування кореневого каналу під мікроскопом', 2600, true, null, null],
      ['Художня реставрація зуба', 2900, true, null, null],
    ],
  },
  {
    slug: 'whitening',
    category: 'aesthetic',
    title: 'Професійне відбілювання та гігієна',
    breadcrumbTitle: null,
    navTitle: null,
    menuTitle: 'Професійне відбілювання',
    footerTitle: 'Професійна гігієна',
    pageTitle: null,
    introTitle: 'Безпечне освітлення емалі та комплексний догляд',
    shortDescription: 'Повертаємо зубам чистоту, природний блиск і свіжість подиху.',
    description: [
      'Професійна гігієна та делікатне відбілювання дозволяють повернути зубам природну білизну на 4–8 тонів без пошкодження емалі та підвищеної чутливості. Ми поєднуємо ультразвукове очищення, швейцарський протокол AirFlow та сучасні системи фото- або лазерного відбілювання.',
      "Процедура починається з оцінки стану ясен та емалі, після чого лікар видаляє м'який наліт і зубний камінь, проводить ремінералізацію та підбирає оптимальний рівень освітлення. Результат помітний одразу після одного візиту та зберігається до 1,5–2 років за умови правильного домашнього догляду.",
    ].join('\n\n'),
    indications: ['Пігментація від кави, чаю, куріння', 'Природно темний відтінок емалі'],
    contraindications: ['Підвищена чутливість емалі', 'Вагітність і годування груддю', 'Вік до 18 років'],
    included: ['Огляд і визначення відтінку', 'Захист ясен', 'Відбілювальний гель', 'Ремінералізація'],
    imageUrl: '/img/services/whitening.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 3,
    stagesTitle: 'Етапи проведення процедури',
    pricesTitle: 'Вартість послуг з відбілювання та гігієни',
    priceNote: null,
    images: [
      ['/img/services/whitening-1.webp', 'Професійна чистка за протоколом AirFlow'],
      ['/img/services/whitening-2.webp', 'Делікатне відбілювання та ремінералізація'],
    ],
    stages: [
      ['01', 'Огляд та діагностика стану емалі', 'Визначення вихідного відтінку за шкалою VITA та перевірка чутливості зубів перед процедурою.'],
      ['02', 'Ультразвук та чистка AirFlow', 'Безболісне видалення зубного каменю, пігментованого нальоту від кави чи чаю та полірування поверхні.'],
      ['03', 'Делікатне відбілювання емалі', 'Нанесення захисного гелю на ясна та активація безпечного відбілюючого складу для рівномірного тону.'],
      ['04', 'Ремінералізація та рекомендації', 'Зміцнення емалі фтор- та кальційвмісними препаратами для зняття чутливості та закріплення білизни.'],
    ],
    procedures: [
      ['Консультація стоматолога-гігієніста та визначення відтінку', 300, false, null, null],
      ['Комплексна професійна гігієна (Ультразвук + AirFlow + полірування)', 1800, false, 60, null, 'hygiene'],
      ['Офісне фото-відбілювання зубів (обидві щелепи)', 4500, false, null, null],
      ['Глибоке фторування та ремінералізуюча терапія емалі', 600, false, null, null, 'hygiene'],
    ],
  },
  {
    slug: 'aligners',
    category: 'orthodontics',
    title: 'Вирівнювання прикусу (елайнери та брекети)',
    breadcrumbTitle: null,
    navTitle: 'Вирівнювання прикусу (елайнери)',
    menuTitle: 'Вирівнювання прикусу',
    footerTitle: 'Вирівнювання прикусу',
    pageTitle: 'Вирівнювання прикусу: елайнери та брекети у Вінниці',
    introTitle: 'Сучасна ортодонтія з цифровим 3D-скануванням',
    shortDescription: 'Допомагаємо досягти рівної усмішки та правильного прикусу.',
    description: [
      'Прозорі елайнери — це індивідуальні знімні капи, які поступово переміщують зуби. Вони малопомітні, а можливість зняти їх під час їжі та чищення зубів спрощує щоденний догляд.',
      'Керамічні брекети близькі за кольором до емалі й дають змогу лікарю точно контролювати переміщення зубів. На консультації ортодонт оцінює прикус, проводить 3D-сканування та допомагає обрати метод лікування.',
    ].join('\n\n'),
    indications: ['Скупченість або проміжки між зубами', 'Неправильний прикус', 'Рецидив після брекетів'],
    contraindications: ['Захворювання пародонту в стадії загострення', 'Недостатня дисципліна носіння кап (20–22 години на добу)'],
    included: ['Консультація ортодонта', 'Цифровий зліпок', '3D-план лікування', 'Комплект елайнерів'],
    imageUrl: '/img/services/aligners.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 4,
    stagesTitle: 'Етапи проведення лікування',
    pricesTitle: 'Вартість послуг з вирівнювання прикусу',
    priceNote: 'Остаточну вартість визначають після консультації та діагностики.',
    images: [
      [null, '3D-моделювання прикусу'],
      [null, 'Прозорі елайнери'],
    ],
    stages: [
      ['1.', 'Ортодонтична діагностика та 3D-сканування', 'Лікар оцінює прикус і створює цифрову модель зубних рядів.'],
      ['2.', 'Цифрове моделювання майбутньої посмішки', 'Погоджуємо план і показуємо, як змінюватиметься положення зубів.'],
      ['3.', 'Встановлення брекет-системи або видача кап', 'Починаємо лікування та пояснюємо, як доглядати за зубами й конструкцією.'],
      ['4.', 'Планова корекція та фіксація результату', 'Контролюємо зміни на оглядах і підбираємо ретейнер після лікування.'],
    ],
    procedures: [
      ['Консультація лікаря-ортодонта', 800, false, null, null],
      ['Цифрове 3D-сканування щелеп', 1500, false, null, null],
      ['Керамічна брекет-система', 24000, true, null, null],
      ['Лікування прозорими елайнерами', 45000, true, null, null],
    ],
  },
  {
    slug: 'veneers',
    category: 'aesthetic',
    title: 'Вініри та естетична реставрація',
    breadcrumbTitle: 'Вініри та естетика',
    navTitle: 'Вініри та естетика',
    menuTitle: 'Вініри та естетика',
    footerTitle: 'Естетична стоматологія',
    pageTitle: 'Вініри та естетична реставрація у Вінниці',
    introTitle: 'Природна ідеальна посмішка з ультратонкими керамічними вінірами',
    shortDescription: 'Відновлюємо форму й колір зубів з увагою до природної естетики.',
    description: [
      'Цифровий дизайн посмішки (DSD) допомагає оцінити форму й пропорції зубів до початку лікування. Під час примірки разом уточнюємо форму та підбираємо відтінок, який природно поєднується з вашими зубами.',
      'Обсяг підготовки залежить від стану зубів: коли це можливо, зберігаємо максимум емалі. Кераміка E-max поєднує міцність і природну прозорість, а довговічність вінірів залежить від прикусу, гігієни та регулярних оглядів.',
    ].join('\n\n'),
    indications: ['Стійка пігментація', 'Сколи та нерівні краї', 'Проміжки між передніми зубами'],
    contraindications: ['Бруксизм без лікування', 'Значне руйнування зуба'],
    included: ['Цифровий дизайн усмішки', 'Mock-up', 'Тимчасові вініри', 'Фіксація'],
    imageUrl: '/img/services/veneers.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 5,
    stagesTitle: 'Етапи встановлення вінірів',
    pricesTitle: 'Вартість вінірів та реставрації',
    priceNote: 'Остаточну вартість визначають після консультації та планування.',
    images: [
      [null, 'Цифровий дизайн посмішки'],
      [null, 'Керамічні вініри E-max'],
    ],
    stages: [
      ['1.', 'Фотопротокол та 3D-моделювання посмішки', 'Фотографуємо зуби й створюємо цифрову модель, щоб спланувати форму та пропорції.'],
      ['2.', 'Примірка майбутньої форми (Mock-up)', 'Переносимо заплановану форму на зуби тимчасовим матеріалом, щоб оцінити її до лікування.'],
      ['3.', 'Делікатна підготовка та цифровий відбиток', 'За потреби мінімально готуємо емаль і скануємо зуби для виготовлення вінірів.'],
      ['4.', 'Фіксація індивідуальних керамічних вінірів', 'Приміряємо вініри, перевіряємо відтінок і прикус, а потім фіксуємо їх.'],
    ],
    procedures: [
      ['Консультація ортопеда та дизайн посмішки', 1500, true, null, null],
      ['Композитний вінір / пряма реставрація', 3500, true, null, null],
      ['Керамічний вінір E-max', 12000, true, null, null],
      ['Ультратонкий вінір на рефракторі', 15000, true, null, null],
    ],
  },
  {
    slug: 'pediatric',
    category: 'pediatric',
    title: 'Дитяча стоматологія без стресу',
    breadcrumbTitle: null,
    navTitle: null,
    menuTitle: 'Дитяча стоматологія',
    footerTitle: 'Дитяча стоматологія',
    pageTitle: 'Дитяча стоматологія без стресу у Вінниці',
    introTitle: 'Дбайливе лікування дитячих зубів у ігровій формі',
    shortDescription: 'Знайомимо дитину зі стоматологією спокійно та без зайвого страху.',
    description: [
      'Перший візит може бути знайомством без лікування. У формі гри дитина оглядає кабінет, знайомиться з лікарем та інструментами, а ми пояснюємо кожен крок простими словами й даємо час звикнути.',
      'Під час лікування уважно стежимо за самопочуттям дитини, домовляємося про сигнал для паузи та за потреби застосовуємо місцеву анестезію, щоб зменшити біль. Якщо пломба підходить для лікування, дитина може обрати її колір.',
    ].join('\n\n'),
    indications: [],
    contraindications: [],
    included: [],
    imageUrl: '/img/services/pediatric.webp',
    isPopular: true,
    isActive: true,
    sortOrder: 6,
    stagesTitle: 'Етапи проведення лікування',
    pricesTitle: 'Вартість послуг дитячої стоматології',
    priceNote: 'Остаточну вартість визначають після огляду.',
    images: [
      [null, 'Адаптаційний прийом дитини'],
      [null, 'Сучасний дитячий кабінет'],
    ],
    stages: [
      ['1.', 'Адаптаційне знайомство у формі гри', 'Дитина знайомиться з лікарем і кабінетом у своєму темпі.'],
      ['2.', 'Бережна діагностика та огляд', 'Оглядаємо зуби й ясна та обговорюємо результати з батьками.'],
      ['3.', 'Безболісне лікування або герметизація', 'Підбираємо процедуру й за потреби застосовуємо місцеву анестезію.'],
      ['4.', 'Подарунок та навчання догляду за зубами', 'Показуємо, як чистити зуби вдома, і даруємо дитині невеликий подарунок.'],
    ],
    procedures: [
      ['Адаптаційний візит та консультація', 700, false, null, null],
      ['Професійна гігієна молочних зубів', 1100, false, null, null],
      ['Герметизація фісур одного зуба', 800, false, null, null],
      ['Лікування карієсу молочного зуба', 1400, true, null, null],
    ],
  },
  {
    slug: '3d-diagnostics',
    category: 'diagnostics',
    title: '3D-діагностика та КТ',
    shortDescription: 'Об’ємна діагностика для оцінки стану зубів і точного планування лікування.',
    description:
      'Комп’ютерна томографія показує зуби, корені й кістку в трьох вимірах. Це основа для планування імплантації, лікування каналів і ортодонтії. Доза опромінення нижча, ніж у звичайного КТ.',
    indications: ['Планування імплантації', 'Складне лікування каналів', 'Ретиновані зуби'],
    contraindications: ['Вагітність'],
    included: ['Знімок КТ', 'Запис на носій або в хмару', 'Опис лікаря'],
    isPopular: false,
    isActive: false,
    sortOrder: 7,
    images: [],
    stages: [
      [null, 'Знімок', 'Сканування триває до 20 секунд.'],
      [null, 'Опис', 'Лікар аналізує знімок і пояснює результат.'],
    ],
    procedures: [
      ['КТ обох щелеп', 1400, false, 15, 20],
      ['Панорамний знімок', 450, false, 10, 15],
    ],
  },
  {
    slug: 'professional-hygiene',
    category: 'hygiene',
    title: 'Професійна гігієна',
    shortDescription: 'Видалення зубного каменю та нальоту, полірування і фторування емалі.',
    description:
      'Професійна гігієна прибирає наліт і камінь, до яких не дістає щітка. Рекомендуємо проходити її раз на 6 місяців: це найпростіша профілактика карієсу і запалення ясен.',
    indications: ['Зубний камінь і наліт', 'Кровоточивість ясен', 'Підготовка до лікування'],
    contraindications: ['Гострі інфекційні захворювання'],
    included: ['Ультразвукова чистка', 'AirFlow', 'Полірування', 'Фторування'],
    isPopular: false,
    isActive: false,
    sortOrder: 8,
    images: [],
    stages: [
      [null, 'Ультразвук', 'Видаляємо твердий зубний камінь.'],
      [null, 'AirFlow', 'Прибираємо м’який наліт і пігментацію.'],
      [null, 'Полірування і фторування', 'Згладжуємо емаль і зміцнюємо її фтором.'],
    ],
    procedures: [['Професійна гігієна', 1600, false, 50, 60]],
  },
  {
    slug: 'prosthetics',
    category: 'prosthetics',
    title: 'Протезування',
    shortDescription: 'Коронки, мости та протези на імплантах для відновлення жування й естетики.',
    description:
      'Відновлюємо зруйновані або втрачені зуби коронками та мостами з цирконію й кераміки. Конструкції виготовляє цифрова лабораторія, тому вони точно прилягають і довго служать.',
    indications: ['Значне руйнування зуба', 'Відсутність зубів', 'Зуби після лікування каналів'],
    contraindications: ['Незалікуване запалення ясен'],
    included: ['Препарування', 'Цифровий зліпок', 'Тимчасова коронка', 'Фіксація постійної конструкції'],
    isPopular: false,
    isActive: false,
    sortOrder: 9,
    images: [],
    stages: [
      [null, 'Підготовка', 'Лікуємо і готуємо зуби до протезування.'],
      [null, 'Зліпок', 'Скануємо зуби і передаємо дані в лабораторію.'],
      [null, 'Фіксація', 'Приміряємо і фіксуємо коронку або міст.'],
    ],
    procedures: [
      ['Коронка з цирконію', 9000, false, 60, 90],
      ['Металокерамічна коронка', 5200, false, 60, 90],
    ],
  },
];

const retiredProcedures = [
  'Імплант Osstem (Корея)',
  'Імплант Straumann (Швейцарія)',
  'Синус-ліфтинг',
  'Лікування поверхневого карієсу',
  'Відбілювання ZOOM 4',
  'Домашнє відбілювання з капами',
  'Консультація ортодонта',
  'Лікування елайнерами',
  'Керамічний вінір E.max',
  'Композитний вінір',
];

const clinicInfo = {
  address: 'м. Вінниця, вул. Соборна, 45',
  phone: '+38 (067) 432-18-90',
  about: 'Стоматологічна клініка у Вінниці. Турбота про здоров’я вашої усмішки — від профілактики до відновлення зубів.',
  hoursShort: 'Пн–Сб: 09:00 – 20:00',
};

const clinicHours = [
  ['Пн–Пт', '09:00 – 20:00'],
  ['Сб', '09:00 – 20:00'],
  ['Нд', 'За попереднім записом'],
];

const doctors = [
  {
    slug: 'oleksandr-kovalenko',
    fullName: 'Олександр Коваленко',
    position: 'Головний лікар, хірург-імплантолог',
    practiceStartYear: 2012,
    bio: 'Головний лікар клініки. Встановлює імпланти за цифровими шаблонами і відновлює зуби під ключ: від КТ до постійної коронки.',
    education: 'Вінницький національний медичний університет ім. М. І. Пирогова; спеціалізація з хірургічної стоматології',
    sortOrder: 1,
    isFeatured: true,
    specializations: ['implantology', 'surgery'],
    services: ['implantation', '3d-diagnostics'],
    certificates: [['Straumann Implantology Course', 2023], ['Синус-ліфтинг і кісткова пластика', 2019]],
    schedule: [[1, '09:00', '17:00'], [2, '09:00', '17:00'], [4, '09:00', '17:00'], [6, '09:00', '14:00']],
  },
  {
    slug: 'iryna-melnyk',
    fullName: 'Ірина Мельник',
    position: 'Лікар-стоматолог терапевт, ендодонтист',
    practiceStartYear: 2016,
    bio: 'Лікує карієс і кореневі канали під мікроскопом. Зберігає власні зуби навіть у складних випадках.',
    education: 'Національний медичний університет ім. О. О. Богомольця, стоматологічний факультет',
    sortOrder: 2,
    isFeatured: true,
    specializations: ['therapy', 'endodontics'],
    services: ['caries-treatment'],
    certificates: [['Мікроскоп в ендодонтії', 2022], ['Сучасні методи пломбування каналів', 2020]],
    schedule: [[1, '12:00', '20:00'], [3, '12:00', '20:00'], [5, '12:00', '20:00'], [6, '09:00', '14:00']],
  },
  {
    slug: 'maksym-savchenko',
    fullName: 'Максим Савченко',
    position: 'Лікар-ортопед, спеціаліст із вінірів',
    practiceStartYear: 2015,
    bio: 'Відновлює зуби коронками та вінірами. Перед роботою робить примірку, щоб пацієнт побачив результат заздалегідь.',
    education: 'Вінницький національний медичний університет ім. М. І. Пирогова; спеціалізація з ортопедичної стоматології',
    sortOrder: 3,
    isFeatured: true,
    specializations: ['prosthetics', 'aesthetic'],
    services: ['veneers', 'prosthetics'],
    certificates: [['Керамічні вініри: від планування до фіксації', 2023], ['Цифрове моделювання усмішки', 2021]],
    schedule: [[2, '09:00', '17:00'], [3, '09:00', '17:00'], [4, '12:00', '20:00'], [5, '12:00', '20:00']],
  },
  {
    slug: 'olena-tkachuk',
    fullName: 'Олена Ткачук',
    position: 'Лікар-ортодонт, спеціаліст з елайнерів',
    practiceStartYear: 2018,
    bio: 'Лікує порушення прикусу в дорослих і дітей брекетами та елайнерами. Планує лікування в 3D і показує пацієнту результат ще до початку.',
    education: 'Національний медичний університет ім. О. О. Богомольця; інтернатура з ортодонтії',
    sortOrder: 4,
    isFeatured: true,
    specializations: ['orthodontics'],
    services: ['aligners'],
    certificates: [['Сертифікований лікар Invisalign', 2022], ['Цифрове планування в ортодонтії', 2020]],
    schedule: [[1, '09:00', '15:00'], [2, '14:00', '20:00'], [3, '09:00', '15:00'], [4, '14:00', '20:00']],
  },
  {
    slug: 'dmytro-bondarenko',
    fullName: 'Дмитро Бондаренко',
    position: 'Хірург-стоматолог, пародонтолог',
    practiceStartYear: 2017,
    bio: 'Проводить видалення зубів, кісткову пластику та лікування ясен. Пояснює, як підготуватися до втручання і як доглядати після нього.',
    education: 'Вінницький національний медичний університет ім. М. І. Пирогова; спеціалізація з хірургічної стоматології',
    sortOrder: 5,
    isFeatured: false,
    specializations: ['surgery', 'periodontics'],
    services: ['implantation'],
    certificates: [['Пародонтологія: консервативне та хірургічне лікування', 2022], ['Атравматичне видалення зубів', 2019]],
    schedule: [[3, '09:00', '17:00'], [5, '09:00', '17:00'], [6, '09:00', '14:00']],
  },
  {
    slug: 'nataliia-shevchenko',
    fullName: 'Наталія Шевченко',
    position: 'Дитячий лікар-стоматолог',
    practiceStartYear: 2019,
    bio: 'Лікує зуби дітям у спокійному темпі: спершу знайомство й гра, потім лікування. Навчає батьків доглядати за дитячими зубами.',
    education: 'Національний медичний університет ім. О. О. Богомольця; інтернатура з дитячої стоматології',
    sortOrder: 6,
    isFeatured: false,
    specializations: ['pediatric'],
    services: ['pediatric', 'professional-hygiene'],
    certificates: [['Дитяча стоматологія без стресу', 2023], ['Профілактика карієсу в дітей', 2021]],
    schedule: [[1, '09:00', '15:00'], [2, '14:00', '20:00'], [4, '09:00', '15:00'], [6, '09:00', '14:00']],
  },
  {
    slug: 'artem-kravchuk',
    fullName: 'Артем Кравчук',
    position: 'Лікар-стоматолог терапевт, реставратор',
    practiceStartYear: 2020,
    bio: 'Лікує карієс і виконує художні реставрації з увагою до природного відтінку та форми зуба.',
    education: 'Вінницький національний медичний університет ім. М. І. Пирогова, стоматологічний факультет',
    sortOrder: 7,
    isFeatured: false,
    specializations: ['therapy', 'aesthetic'],
    services: ['caries-treatment', 'veneers', 'whitening'],
    certificates: [['Естетична реставрація фронтальної групи зубів', 2022], ['Композитні реставрації бічних зубів', 2021]],
    schedule: [[2, '09:00', '17:00'], [3, '12:00', '20:00'], [5, '09:00', '17:00']],
  },
  {
    slug: 'maryna-lysenko',
    fullName: 'Марина Лисенко',
    position: 'Лікар-гігієніст, спеціаліст із відбілювання',
    practiceStartYear: 2021,
    bio: 'Проводить професійну гігієну та відбілювання. Пояснює кожен крок, тому процедура минає спокійно навіть для тих, хто її боїться.',
    education: 'Вінницький національний медичний університет ім. М. І. Пирогова, стоматологічний факультет',
    sortOrder: 8,
    isFeatured: false,
    specializations: ['hygiene'],
    services: ['professional-hygiene', 'whitening'],
    certificates: [['Курс AirFlow Master, EMS', 2023], ['Клінічне відбілювання Beyond Polus', 2022]],
    schedule: [[1, '14:00', '20:00'], [3, '09:00', '15:00'], [4, '14:00', '20:00'], [5, '09:00', '15:00']],
  },
];

const doctorOrder = {
  whitening: ['maryna-lysenko', 'artem-kravchuk'],
};

const reviews = [
  {
    authorName: 'Олена К.',
    city: 'Вінниця',
    title: null,
    rating: 5,
    text: 'Звернулася до клініки з болем у зубі. Лікар спокійно пояснив, що потрібно зробити, та відповів на всі мої запитання. Лікування пройшло комфортно, а після прийому я отримала зрозумілі рекомендації. Дуже ціную таке уважне ставлення!',
    status: 'APPROVED',
    placement: 'SERVICES',
    createdAt: '2026-11-28T12:00:00Z',
    doctor: null,
  },
  {
    authorName: 'Стівен Ванел',
    city: 'м. Вінниця',
    title: 'Приємно вразило оснащення',
    rating: 5,
    text: 'Мене приємно вразило оснащення Dentist Clinic та робота команди. Тут знайшли відповіді на всі мої запитання щодо догляду за зубами. Дуже задоволений увагою та допомогою.',
    status: 'APPROVED',
    placement: 'HOME',
    createdAt: '2026-12-05T10:00:00Z',
    doctor: null,
  },
  {
    authorName: 'Оксана Гуменюк',
    city: 'м. Вінниця',
    title: 'Імплантація без страху',
    rating: 5,
    text: 'Дуже боялася імплантації, але Олександр Коваленко все пояснив і показав план на КТ. Процедура пройшла спокійно, через тиждень уже забула, що щось робили.',
    status: 'APPROVED',
    createdAt: '2026-11-21T14:30:00Z',
    doctor: 'oleksandr-kovalenko',
  },
  {
    authorName: 'Андрій Поліщук',
    city: 'м. Жмеринка',
    title: 'Елайнери – найкраще рішення',
    rating: 5,
    text: 'Олена Ткачук підібрала елайнери і показала результат ще до початку лікування. За рік зуби рівні, а капи ніхто навіть не помічав.',
    status: 'APPROVED',
    createdAt: '2026-11-02T09:15:00Z',
    doctor: 'olena-tkachuk',
  },
  {
    authorName: 'Марія Лисенко',
    city: 'м. Вінниця',
    title: 'Природні вініри',
    rating: 5,
    text: 'Максим Савченко зробив вініри так, що вони виглядають як власні зуби. Особливо сподобалась примірка до початку роботи.',
    status: 'APPROVED',
    createdAt: '2026-10-18T16:45:00Z',
    doctor: 'maksym-savchenko',
  },
  {
    authorName: 'Віктор Мороз',
    city: 'м. Вінниця',
    title: 'Турбота про ветеранів',
    rating: 5,
    text: 'Записали поза чергою, КТ зробили безкоштовно і дали знижку за посвідченням УБД. Персонал уважний, усе чітко й без зайвих розмов.',
    status: 'APPROVED',
    createdAt: '2026-10-03T11:00:00Z',
    doctor: null,
  },
  {
    authorName: 'Наталія Кравець',
    city: 'м. Вінниця',
    title: 'Гігієна без болю',
    rating: 5,
    text: 'Марина Лисенко провела чистку дуже делікатно і розповіла, як правильно доглядати за яснами. Тепер ходжу кожні пів року.',
    status: 'APPROVED',
    createdAt: '2026-09-12T13:20:00Z',
    doctor: 'maryna-lysenko',
  },
  {
    authorName: 'Ігор Савчук',
    city: 'м. Вінниця',
    title: 'Довелося трохи почекати',
    rating: 4,
    text: 'Лікування якісне, але прийом почався на 15 хвилин пізніше запланованого.',
    status: 'PENDING',
    createdAt: '2026-12-08T18:00:00Z',
    doctor: null,
  },
];

async function seedCategories() {
  const ids = {};
  for (const { slug, name, sortOrder } of categories) {
    const row = await prisma.serviceCategory.upsert({
      where: { slug },
      update: { name, sortOrder },
      create: { slug, name, sortOrder },
    });
    ids[slug] = row.id;
  }
  return ids;
}

async function seedSpecializations() {
  const ids = {};
  for (const { slug, name } of specializations) {
    const row = await prisma.specialization.upsert({ where: { slug }, update: { name }, create: { slug, name } });
    ids[slug] = row.id;
  }
  return ids;
}

async function upsertProcedure(categoryId, [title, price, priceFrom, durationMin, durationMax], sortOrder, isActive) {
  const data = { categoryId, title, price, priceFrom, durationMin, durationMax, sortOrder, isActive };
  const existing = await prisma.procedure.findFirst({ where: { categoryId, title } });
  return existing
    ? prisma.procedure.update({ where: { id: existing.id }, data })
    : prisma.procedure.create({ data });
}

async function seedServices(categoryIds) {
  const ids = {};
  for (const { slug, category, images, stages, procedures, ...fields } of services) {
    const data = { ...fields, categoryId: categoryIds[category] };
    const service = await prisma.service.upsert({ where: { slug }, update: data, create: { slug, ...data } });
    ids[slug] = service.id;

    await prisma.serviceImage.deleteMany({ where: { serviceId: service.id } });
    await prisma.serviceImage.createMany({
      data: images.map(([imageUrl, caption], i) => ({ serviceId: service.id, position: i + 1, imageUrl, caption })),
    });

    await prisma.serviceStage.deleteMany({ where: { serviceId: service.id } });
    await prisma.serviceStage.createMany({
      data: stages.map(([badge, title, description], i) => ({
        serviceId: service.id,
        position: i + 1,
        badge,
        title,
        description,
      })),
    });

    await prisma.serviceProcedure.deleteMany({ where: { serviceId: service.id } });
    for (const [i, row] of procedures.entries()) {
      const categoryId = categoryIds[row[5] ?? category];
      const procedure = await upsertProcedure(categoryId, row, i + 1, fields.isActive);
      await prisma.serviceProcedure.create({
        data: { serviceId: service.id, procedureId: procedure.id, sortOrder: i + 1 },
      });
    }
  }

  await prisma.procedure.updateMany({ where: { title: { in: retiredProcedures } }, data: { isActive: false } });
  return ids;
}

async function seedClinic() {
  await prisma.clinicInfo.upsert({ where: { id: 1 }, update: clinicInfo, create: clinicInfo });
  await prisma.clinicHours.deleteMany();
  await prisma.clinicHours.createMany({
    data: clinicHours.map(([days, time], i) => ({ position: i + 1, days, time })),
  });
}

async function seedDoctors(serviceIds, specializationIds) {
  const ids = {};
  for (const { slug, specializations: specs, services: svc, certificates, schedule, ...fields } of doctors) {
    const data = { ...fields, photoUrl: `/img/doctors/${slug}.png`, isActive: true };
    const doctor = await prisma.doctor.upsert({ where: { slug }, update: data, create: { slug, ...data } });
    ids[slug] = doctor.id;

    await prisma.doctorSpecialization.deleteMany({ where: { doctorId: doctor.id } });
    await prisma.doctorSpecialization.createMany({
      data: specs.map((s) => ({ doctorId: doctor.id, specializationId: specializationIds[s] })),
    });

    await prisma.doctorService.deleteMany({ where: { doctorId: doctor.id } });
    await prisma.doctorService.createMany({
      data: svc.map((s) => ({
        doctorId: doctor.id,
        serviceId: serviceIds[s],
        sortOrder: doctorOrder[s]?.indexOf(slug) ?? 0,
      })),
    });

    await prisma.doctorCertificate.deleteMany({ where: { doctorId: doctor.id } });
    await prisma.doctorCertificate.createMany({
      data: certificates.map(([title, year]) => ({ doctorId: doctor.id, title, year })),
    });

    await prisma.doctorSchedule.deleteMany({ where: { doctorId: doctor.id } });
    await prisma.doctorSchedule.createMany({
      data: schedule.map(([weekday, start, end]) => ({
        doctorId: doctor.id,
        weekday,
        startTime: time(start),
        endTime: time(end),
      })),
    });
  }
  return ids;
}

async function seedReviews(doctorIds) {
  for (const { doctor, createdAt, ...fields } of reviews) {
    const data = { ...fields, createdAt: new Date(createdAt), doctorId: doctor ? doctorIds[doctor] : null };
    const existing = await prisma.review.findFirst({ where: { authorName: fields.authorName, title: fields.title } });
    if (existing) await prisma.review.update({ where: { id: existing.id }, data });
    else await prisma.review.create({ data });
  }
}

async function main() {
  const categoryIds = await seedCategories();
  const specializationIds = await seedSpecializations();
  const serviceIds = await seedServices(categoryIds);
  const doctorIds = await seedDoctors(serviceIds, specializationIds);
  await seedReviews(doctorIds);
  await seedClinic();

  console.log(
    `Готово: ${categories.length} категорій, ${services.length} послуг, ` +
      `${doctors.length} лікарів, ${reviews.length} відгуків`,
  );
}

try {
  await main();
} catch (error) {
  console.error('Seed не вдався:', error);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
