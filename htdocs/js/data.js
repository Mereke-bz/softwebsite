// Site content, separated from markup (NFR-7). Every visible text is an
// object { en, ru, kk } (FR-11, Task #05). Proper nouns (Java, KBTU course
// codes, ARYSTAN ONLINE 2.0) are plain strings: they are the same in every language.
//
// Rules (AGENTS.md, T2): only true information provided by the author; no phone,
// home address, IIN, grades or documents. Empty optional fields are hidden by
// the renderers; `npm run check:content` lists what is still missing.

export const profile = {
  photo: 'assets/profile.jpg', // author's own photo, EXIF removed (T2)
  contacts: {
    email: 'merekebazarbaev842@gmail.com', // public contact email chosen by the author
    telegram: 'merekebz', // username without @ → https://t.me/merekebz
    github: 'https://github.com/Mereke-bz',
    linkedin: null, // optional
  },
  // Web3Forms access key. It is public by design (it only lets visitors send
  // email to the author), so it is not a secret. https://web3forms.com
  web3formsKey: 'fd843c4d-60eb-4458-9b6d-f124b887ebc7',
};

// "Now": where engineering, teaching and current work meet (Design reference).
export const now = [
  {
    en: 'Developing ARYSTAN ONLINE 2.0, an educational testing platform: the test scoring system, recovery of Moodle media files and integration of AI agents.',
    ru: 'Разрабатываю ARYSTAN ONLINE 2.0 — образовательную платформу для тестирования: систему оценивания тестов, восстановление медиафайлов Moodle и интеграцию ИИ-агентов.',
    kk: 'ARYSTAN ONLINE 2.0 білім беру және тестілеу платформасын әзірлеп жатырмын: тест бағалау жүйесі, Moodle медиафайлдарын қалпына келтіру және ЖИ-агенттерді біріктіру.',
  },
  {
    en: 'Preparing high-school students for the UNT in mathematics and informatics with my own practice tests, notes and problem sets written in LaTeX.',
    ru: 'Готовлю старшеклассников к ЕНТ по математике и информатике: составляю авторские пробные тесты, конспекты и задачи в LaTeX.',
    kk: 'Жоғары сынып оқушыларын математика мен информатикадан ҰБТ-ға дайындаймын: LaTeX-те авторлық сынақ тесттерін, конспектілер мен есептер құрастырамын.',
  },
  {
    en: 'Mentoring junior students at KBTU: helping them settle in, organising meetings and coordinating the student chat.',
    ru: 'Курирую младшекурсников КБТУ: помогаю адаптироваться, организую встречи и координирую студенческий чат.',
    kk: 'ҚБТУ-дың кіші курс студенттеріне тәлімгермін: бейімделуге көмектесемін, кездесулер ұйымдастырамын және студенттік чатты үйлестіремін.',
  },
];

// FR-12
export const about = {
  interests: [
    { en: 'Computer engineering', ru: 'Компьютерная инженерия', kk: 'Компьютерлік инженерия' },
    {
      en: 'Architecture of distributed and parallel systems',
      ru: 'Архитектура распределённых и параллельных систем',
      kk: 'Үлестірілген және параллель жүйелер архитектурасы',
    },
    { en: 'Pedagogy and EdTech', ru: 'Педагогика и EdTech', kk: 'Педагогика және EdTech' },
    { en: 'English (B2 level)', ru: 'Английский язык (уровень B2)', kk: 'Ағылшын тілі (B2 деңгейі)' },
    { en: 'European football', ru: 'Европейский футбол', kk: 'Еуропа футболы' },
  ],
  achievements: [
    {
      en: 'Reached the interview stage of the AIESEC selection for the oGV Specialist role.',
      ru: 'Прошёл отбор в AIESEC до этапа интервью на позицию oGV Specialist.',
      kk: 'AIESEC іріктеуінде oGV Specialist лауазымы бойынша сұхбат кезеңіне дейін өттім.',
    },
    {
      en: 'Wrote my own study guides in mathematics and informatics.',
      ru: 'Разработал собственные методические пособия по математике и информатике.',
      kk: 'Математика және информатика бойынша өз әдістемелік құралдарымды әзірледім.',
    },
  ],
  activities: [
    {
      en: 'UNT tutoring and writing study materials in LaTeX',
      ru: 'Подготовка к ЕНТ и составление учебных материалов в LaTeX',
      kk: 'ҰБТ-ға дайындау және LaTeX-те оқу материалдарын құрастыру',
    },
    {
      en: 'Student mentoring at KBTU',
      ru: 'Менторство студентов в КБТУ',
      kk: 'ҚБТУ-да студенттерге тәлімгерлік',
    },
  ],
  plans: [
    {
      en: 'Grow as a Computer & Software Engineer.',
      ru: 'Развиваться как инженер в области компьютерных систем и программного обеспечения.',
      kk: 'Компьютерлік жүйелер және бағдарламалық қамтамасыз ету инженері ретінде даму.',
    },
    {
      en: 'Scale EdTech tools for UNT preparation.',
      ru: 'Масштабировать EdTech-инструменты для подготовки к ЕНТ.',
      kk: 'ҰБТ-ға дайындыққа арналған EdTech құралдарын кеңейту.',
    },
  ],
};

// FR-5. `cat` matches the keys skills.cat.* in the locale files.
export const skills = [
  ...['Java', 'Python', 'C++', 'C', 'JavaScript', 'SQL'].map((name) => ({ name, cat: 'languages' })),
  ...['Spring Boot', 'Spring WebFlux', 'Django', 'REST APIs', 'Apache Kafka'].map((name) => ({ name, cat: 'backend' })),
  ...['PostgreSQL', 'MongoDB', 'Docker', 'Git', 'GitHub', 'Linux (openEuler)'].map((name) => ({ name, cat: 'devops' })),
  ...['NI Multisim', 'Falstad Circuit Simulator', 'NI ELVIS III', 'LaTeX'].map((name) => ({ name, cat: 'hardware' })),
  { name: { en: 'Mathematics (UNT)', ru: 'Математика (ЕНТ)', kk: 'Математика (ҰБТ)' }, cat: 'teaching' },
  { name: { en: 'Informatics (UNT)', ru: 'Информатика (ЕНТ)', kk: 'Информатика (ҰБТ)' }, cat: 'teaching' },
];

// FR-3, FR-4. `cat` is one of: backend, web, systems. `stack` and `github` are optional.
export const projects = [
  {
    id: 'arystan',
    cat: 'web',
    title: 'ARYSTAN ONLINE 2.0',
    summary: {
      en: 'Educational testing web platform. My role: backend and full-stack developer.',
      ru: 'Образовательная веб-платформа для тестирования. Моя роль — backend и full-stack разработка.',
      kk: 'Тестілеуге арналған білім беру веб-платформасы. Менің рөлім — backend және full-stack әзірлеу.',
    },
    problem: {
      en: 'An educational and testing web platform. I work on its backend and full-stack parts.',
      ru: 'Образовательная и тестовая веб-платформа. Я работаю над её backend- и full-stack-частью.',
      kk: 'Білім беру және тестілеу веб-платформасы. Мен оның backend және full-stack бөлігімен жұмыс істеймін.',
    },
    highlights: [
      { en: 'Test scoring system', ru: 'Система оценивания тестов', kk: 'Тест бағалау жүйесі' },
      { en: 'Recovery of Moodle media files', ru: 'Восстановление медиафайлов Moodle', kk: 'Moodle медиафайлдарын қалпына келтіру' },
      { en: 'Integration of AI agents', ru: 'Интеграция ИИ-агентов', kk: 'ЖИ-агенттерді біріктіру' },
    ],
    stack: [], // TODO(author, optional): technologies used in this project
  },
];

// FR-7. Newest first. `period` and `subjects` are optional.
export const timeline = [
  {
    id: 'arystan',
    org: 'ARYSTAN ONLINE 2.0',
    title: { en: 'Backend & Full-Stack Developer', ru: 'Backend и full-stack разработчик', kk: 'Backend және full-stack әзірлеуші' },
    period: null, // optional, e.g. { en: '2025 — now', ru: '2025 — сейчас', kk: '2025 — қазір' }
  },
  {
    id: 'kbtu',
    org: {
      en: 'Kazakh-British Technical University (KBTU), Almaty',
      ru: 'Казахстанско-Британский технический университет (КБТУ), Алматы',
      kk: 'Қазақстан-Британ техникалық университеті (ҚБТУ), Алматы',
    },
    title: {
      en: "Bachelor's, Computer Engineering & Software — 3rd year",
      ru: 'Бакалавриат, Computer Engineering & Software — 3 курс',
      kk: 'Бакалавриат, Computer Engineering & Software — 3-курс',
    },
    period: null, // optional
    subjects: [
      { en: 'Software Engineering', ru: 'Программная инженерия', kk: 'Бағдарламалық инженерия' },
      { en: 'Enterprise Architecture', ru: 'Архитектура предприятия', kk: 'Кәсіпорын архитектурасы' },
      { en: 'Parallel Computing', ru: 'Параллельные вычисления', kk: 'Параллель есептеулер' },
      { en: 'Foundation of Electrical Engineering', ru: 'Основы электротехники', kk: 'Электротехника негіздері' },
      { en: 'Algorithms & Data Structures', ru: 'Алгоритмы и структуры данных', kk: 'Алгоритмдер және деректер құрылымдары' },
      { en: 'Databases', ru: 'Базы данных', kk: 'Дерекқорлар' },
      { en: 'Philosophy (HUM1102)', ru: 'Философия (HUM1102)', kk: 'Философия (HUM1102)' },
    ],
  },
  {
    id: 'tutoring',
    org: null,
    title: {
      en: 'Mathematics & Informatics Tutor (UNT preparation)',
      ru: 'Репетитор по математике и информатике (подготовка к ЕНТ)',
      kk: 'Математика және информатика репетиторы (ҰБТ-ға дайындық)',
    },
    period: null, // optional
  },
  {
    id: 'mentoring',
    org: { en: 'KBTU', ru: 'КБТУ', kk: 'ҚБТУ' },
    title: { en: 'University Student Mentor', ru: 'Ментор студентов', kk: 'Студенттер тәлімгері' },
    period: null, // optional
  },
  {
    id: 'school',
    org: { en: 'School #37, Atyrau', ru: 'Школа №37, г. Атырау', kk: 'Атырау қаласы, №37 мектеп' },
    title: { en: 'Secondary school', ru: 'Среднее образование', kk: 'Орта білім' },
    period: null, // optional: graduation year
  },
];

// FR-6. Questions written for this site (not copied from test books).
// `answer` is the index of the correct option.
export const quiz = [
  {
    question: {
      en: 'Solve the equation: 2^(x+1) = 32',
      ru: 'Решите уравнение: 2^(x+1) = 32',
      kk: 'Теңдеуді шешіңіз: 2^(x+1) = 32',
    },
    options: ['3', '4', '5', '16'],
    answer: 1,
    steps: [
      { en: '32 = 2^5, so 2^(x+1) = 2^5.', ru: '32 = 2^5, значит 2^(x+1) = 2^5.', kk: '32 = 2^5, демек 2^(x+1) = 2^5.' },
      {
        en: 'The bases are equal, so the exponents are equal: x + 1 = 5.',
        ru: 'Основания равны, значит равны и показатели: x + 1 = 5.',
        kk: 'Негіздері тең, сондықтан дәреже көрсеткіштері де тең: x + 1 = 5.',
      },
      { en: 'x = 4.', ru: 'x = 4.', kk: 'x = 4.' },
    ],
  },
  {
    question: {
      en: 'In an arithmetic progression a1 = 3 and d = 4. Find a10.',
      ru: 'В арифметической прогрессии a1 = 3, d = 4. Найдите a10.',
      kk: 'Арифметикалық прогрессияда a1 = 3, d = 4. a10 мүшесін табыңыз.',
    },
    options: ['35', '39', '40', '43'],
    answer: 1,
    steps: [
      {
        en: 'Formula of the n-th term: an = a1 + (n − 1) · d.',
        ru: 'Формула n-го члена: an = a1 + (n − 1) · d.',
        kk: 'n-ші мүшенің формуласы: an = a1 + (n − 1) · d.',
      },
      { en: 'a10 = 3 + 9 · 4 = 3 + 36.', ru: 'a10 = 3 + 9 · 4 = 3 + 36.', kk: 'a10 = 3 + 9 · 4 = 3 + 36.' },
      { en: 'a10 = 39.', ru: 'a10 = 39.', kk: 'a10 = 39.' },
    ],
  },
  {
    question: {
      en: 'Convert the binary number 101101 to decimal.',
      ru: 'Переведите двоичное число 101101 в десятичную систему.',
      kk: 'Екілік 101101 санын ондық санау жүйесіне аударыңыз.',
    },
    options: ['43', '45', '55', '90'],
    answer: 1,
    steps: [
      {
        en: 'Place values from right to left: 1, 2, 4, 8, 16, 32.',
        ru: 'Веса разрядов справа налево: 1, 2, 4, 8, 16, 32.',
        kk: 'Оңнан солға қарай разряд салмақтары: 1, 2, 4, 8, 16, 32.',
      },
      {
        en: 'Add the places that hold a 1: 32 + 8 + 4 + 1.',
        ru: 'Складываем разряды, где стоит 1: 32 + 8 + 4 + 1.',
        kk: '1 тұрған разрядтарды қосамыз: 32 + 8 + 4 + 1.',
      },
      { en: 'Answer: 45.', ru: 'Ответ: 45.', kk: 'Жауабы: 45.' },
    ],
  },
];
