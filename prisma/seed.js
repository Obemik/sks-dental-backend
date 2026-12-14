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
    shortDescription: 'Безболісне відновлення зубів із 3D-плануванням та довічною гарантією на імплант',
    description:
      'Імплантація відновлює втрачений зуб разом із коренем: титановий імплант бере на себе жувальне навантаження, а коронка повертає природний вигляд усмішки. Операцію плануємо за даними КТ, тому заздалегідь знаємо положення імпланта й тривалість лікування.',
    indications: ['Відсутність одного або кількох зубів', 'Рухомі знімні протези', 'Потреба зберегти сусідні зуби без обточування'],
    contraindications: ['Некомпенсований цукровий діабет', 'Важкі захворювання крові', 'Вагітність', 'Активний пародонтит до лікування'],
    included: ['Консультація хірурга-імплантолога', 'КТ та цифрове планування', 'Встановлення імпланта', 'Контрольні огляди'],
    isPopular: true,
    sortOrder: 1,
    stages: [
      ['Консультація і КТ', 'Оглядаємо порожнину рота, робимо КТ і обговорюємо варіанти лікування.'],
      ['Цифрове планування', 'Обираємо систему імпланта й моделюємо його положення в 3D.'],
      ['Встановлення імпланта', 'Встановлюємо імплант під місцевою анестезією, процедура триває близько години.'],
      ['Коронка', 'Після приживлення фіксуємо постійну коронку з кераміки або цирконію.'],
    ],
    procedures: [
      ['Імплант Osstem (Корея)', 18000, false, 60, 90],
      ['Імплант Straumann (Швейцарія)', 32000, false, 60, 90],
      ['Синус-ліфтинг', 19000, true, 60, 120],
    ],
  },
  {
    slug: 'caries-treatment',
    category: 'therapy',
    title: 'Лікування карієсу та реставрація',
    shortDescription: 'Лікування карієсу та відновлення природної форми, кольору й функції зубів.',
    description:
      'Видаляємо уражені тканини під мікроскопом і відновлюємо зуб сучасними композитами. Колір пломби підбираємо за шкалою відтінків, тому реставрацію не видно навіть зблизька.',
    indications: ['Карієс будь-якої глибини', 'Сколи та тріщини емалі', 'Заміна старих пломб'],
    contraindications: ['Алергія на компоненти матеріалу'],
    included: ['Анестезія', 'Ізоляція коффердамом', 'Пломба зі світлового композиту', 'Полірування'],
    isPopular: true,
    sortOrder: 2,
    stages: [
      ['Діагностика', 'Оглядаємо зуб і за потреби робимо прицільний знімок.'],
      ['Лікування', 'Під анестезією видаляємо карієс і готуємо порожнину до реставрації.'],
      ['Реставрація', 'Пошарово відновлюємо форму й колір зуба, перевіряємо прикус.'],
    ],
    procedures: [
      ['Лікування поверхневого карієсу', 1800, false, 40, 60],
      ['Художня реставрація зуба', 2600, false, 60, 90],
    ],
  },
  {
    slug: 'whitening',
    category: 'aesthetic',
    title: 'Професійне відбілювання',
    shortDescription: 'Освітлення відтінку зубів після огляду та підбору відповідної методики.',
    description:
      'Освітлюємо емаль на кілька тонів за один візит. Перед процедурою проводимо професійну гігієну і перевіряємо чутливість зубів, щоб обрати безпечну методику.',
    indications: ['Пігментація від кави, чаю, куріння', 'Природно темний відтінок емалі'],
    contraindications: ['Підвищена чутливість емалі', 'Вагітність і годування груддю', 'Вік до 18 років'],
    included: ['Огляд і визначення відтінку', 'Захист ясен', 'Відбілювальний гель', 'Ремінералізація'],
    isPopular: true,
    sortOrder: 3,
    stages: [
      ['Підготовка', 'Проводимо гігієну і фіксуємо початковий відтінок.'],
      ['Відбілювання', 'Наносимо гель і активуємо його лампою, 3 підходи по 15 хвилин.'],
      ['Закріплення', 'Покриваємо емаль ремінералізувальним препаратом і даємо рекомендації.'],
    ],
    procedures: [
      ['Відбілювання ZOOM 4', 9500, false, 90, 120],
      ['Домашнє відбілювання з капами', 5500, false, null, null],
    ],
  },
  {
    slug: 'aligners',
    category: 'orthodontics',
    title: 'Вирівнювання прикусу (елайнери)',
    shortDescription: 'Корекція положення зубів прозорими елайнерами за індивідуальним планом.',
    description:
      'Прозорі капи поступово переміщують зуби в правильне положення. Їх майже не видно, і їх можна знімати під час їжі. Весь хід лікування ви бачите заздалегідь у 3D-симуляції.',
    indications: ['Скупченість або проміжки між зубами', 'Неправильний прикус', 'Рецидив після брекетів'],
    contraindications: ['Захворювання пародонту в стадії загострення', 'Недостатня дисципліна носіння кап (20–22 години на добу)'],
    included: ['Консультація ортодонта', 'Цифровий зліпок', '3D-план лікування', 'Комплект елайнерів'],
    isPopular: true,
    sortOrder: 4,
    stages: [
      ['Сканування', 'Робимо цифровий зліпок без відбиткових мас.'],
      ['3D-план', 'Показуємо, як зміниться усмішка, і погоджуємо план.'],
      ['Носіння кап', 'Змінюєте капи раз на 1–2 тижні, контроль раз на 6–8 тижнів.'],
      ['Ретенція', 'Закріплюємо результат ретейнером.'],
    ],
    procedures: [
      ['Консультація ортодонта', 600, false, 30, 40],
      ['Лікування елайнерами', 65000, true, null, null],
    ],
  },
  {
    slug: 'veneers',
    category: 'aesthetic',
    title: 'Вініри та естетика',
    shortDescription: 'Корекція форми й відтінку зубів для природної та гармонійної усмішки.',
    description:
      'Керамічні вініри – тонкі накладки на передню поверхню зуба. Вони змінюють форму, колір і пропорції усмішки при мінімальному препаруванні. Перед роботою робимо примірку в роті (mock-up).',
    indications: ['Стійка пігментація', 'Сколи та нерівні краї', 'Проміжки між передніми зубами'],
    contraindications: ['Бруксизм без лікування', 'Значне руйнування зуба'],
    included: ['Цифровий дизайн усмішки', 'Mock-up', 'Тимчасові вініри', 'Фіксація'],
    isPopular: true,
    sortOrder: 5,
    stages: [
      ['Дизайн усмішки', 'Фотографуємо і моделюємо майбутню усмішку.'],
      ['Mock-up', 'Примірка форми прямо в роті до початку роботи.'],
      ['Виготовлення', 'Лабораторія виготовляє вініри, ви носите тимчасові.'],
      ['Фіксація', 'Фіксуємо вініри і перевіряємо прикус.'],
    ],
    procedures: [
      ['Керамічний вінір E.max', 14000, false, 60, 90],
      ['Композитний вінір', 4200, false, 60, 90],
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
    isPopular: true,
    sortOrder: 6,
    stages: [
      ['Знімок', 'Сканування триває до 20 секунд.'],
      ['Опис', 'Лікар аналізує знімок і пояснює результат.'],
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
    sortOrder: 7,
    stages: [
      ['Ультразвук', 'Видаляємо твердий зубний камінь.'],
      ['AirFlow', 'Прибираємо м’який наліт і пігментацію.'],
      ['Полірування і фторування', 'Згладжуємо емаль і зміцнюємо її фтором.'],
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
    sortOrder: 8,
    stages: [
      ['Підготовка', 'Лікуємо і готуємо зуби до протезування.'],
      ['Зліпок', 'Скануємо зуби і передаємо дані в лабораторію.'],
      ['Фіксація', 'Приміряємо і фіксуємо коронку або міст.'],
    ],
    procedures: [
      ['Коронка з цирконію', 9000, false, 60, 90],
      ['Металокерамічна коронка', 5200, false, 60, 90],
    ],
  },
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
    services: ['caries-treatment', 'professional-hygiene'],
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

const reviews = [
  {
    authorName: 'Стівен Ванел',
    city: 'м. Вінниця',
    title: 'Приємно вразило оснащення',
    rating: 5,
    text: 'Мене приємно вразило оснащення Dentist Clinic та робота команди. Тут знайшли відповіді на всі мої запитання щодо догляду за зубами. Дуже задоволений увагою та допомогою.',
    status: 'APPROVED',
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

async function upsertProcedure(categoryId, [title, price, priceFrom, durationMin, durationMax], sortOrder) {
  const data = { categoryId, title, price, priceFrom, durationMin, durationMax, sortOrder };
  const existing = await prisma.procedure.findFirst({ where: { categoryId, title } });
  return existing
    ? prisma.procedure.update({ where: { id: existing.id }, data })
    : prisma.procedure.create({ data });
}

async function seedServices(categoryIds) {
  const ids = {};
  for (const { slug, category, stages, procedures, ...fields } of services) {
    const data = { ...fields, categoryId: categoryIds[category] };
    const service = await prisma.service.upsert({ where: { slug }, update: data, create: { slug, ...data } });
    ids[slug] = service.id;

    await prisma.serviceStage.deleteMany({ where: { serviceId: service.id } });
    await prisma.serviceStage.createMany({
      data: stages.map(([title, description], i) => ({ serviceId: service.id, position: i + 1, title, description })),
    });

    await prisma.serviceProcedure.deleteMany({ where: { serviceId: service.id } });
    for (const [i, row] of procedures.entries()) {
      const procedure = await upsertProcedure(data.categoryId, row, i + 1);
      await prisma.serviceProcedure.create({
        data: { serviceId: service.id, procedureId: procedure.id, sortOrder: i + 1 },
      });
    }
  }
  return ids;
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
      data: svc.map((s) => ({ doctorId: doctor.id, serviceId: serviceIds[s] })),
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
