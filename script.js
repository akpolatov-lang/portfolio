const menuToggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#main-menu');
const mobile = window.matchMedia('(max-width: 48rem)');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menu.hidden = mobile.matches && !open;
}

function syncMenu() {
  const focusWasInMenu = menu.contains(document.activeElement);
  const focusWasOnToggle = document.activeElement === menuToggle;
  menuToggle.hidden = !mobile.matches;
  setMenuOpen(false);

  if (mobile.matches && focusWasInMenu) menuToggle.focus();
  if (!mobile.matches && focusWasOnToggle) menu.querySelector('a').focus();
}

menuToggle.addEventListener('click', () => setMenuOpen(menu.hidden));
mobile.addEventListener('change', syncMenu);
syncMenu();

menu.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches || event.defaultPrevented ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  const heading = document.getElementById(link.hash.slice(1))?.querySelector('h1, h2');
  setMenuOpen(false);
  if (heading) {
    heading.tabIndex = -1;
    requestAnimationFrame(() => heading.focus({ preventScroll: true }));
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const contactError = document.querySelector('#contact-error');

contactForm.addEventListener('invalid', (event) => {
  event.preventDefault();
  const field = event.target;
  if (field !== contactForm.querySelector(':invalid')) return;

  delete contactStatus.dataset.sent;
  contactError.dataset.message = field.validity.typeMismatch ? 'invalidEmail' : field.name;
  updateFormFeedback();
  field.focus();
}, true);

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  contactForm.reset();
  delete contactError.dataset.message;
  contactStatus.dataset.sent = 'true';
  updateFormFeedback();
  contactStatus.focus();
});

contactForm.addEventListener('input', () => {
  delete contactError.dataset.message;
  delete contactStatus.dataset.sent;
  updateFormFeedback();
});

const languageSelect = document.querySelector('#site-language');
const translatedNodes = [...document.querySelectorAll('[data-i18n]')];
const uz = Object.fromEntries(translatedNodes.map(node => [node.dataset.i18n, node.textContent]));
const languages = {
  uz: {
    ...uz, title: document.title, nav: 'Asosiy menyu', language: 'Sayt tili', thanks: 'Rahmat!',
    errors: { name: 'Ismingizni kiriting.', email: 'Email manzilingizni kiriting.', message: 'Xabaringizni yozing.', invalidEmail: 'Email manzilini to‘g‘ri kiriting.' }
  },
  ru: {
    title: 'Бахытбай Акполатов — личное портфолио', nav: 'Главное меню', language: 'Язык сайта',
    menu: 'Меню', home: 'Главная', about: 'Обо мне', projects: 'Проекты', contact: 'Связаться',
    name: 'Бахытбай Акполатов', role: 'Предприниматель, преподаватель и наставник',
    bioIntro: 'Я Бахытбай Акполатов — предприниматель, преподаватель и наставник. Живу и работаю в Нукусе. Владею группой компаний BDA Holding. В 2025 году защитил диссертацию PhD по экономике.',
    bioTeaching: 'Получил экономическое образование в Каракалпакском государственном университете. С 1999 года преподаю на экономическом факультете этого университета. Веду курс «Основы предпринимательства» на каракалпакском языке и разбираю на занятиях примеры из собственного опыта. Также работаю с предпринимателями как наставник.',
    bioGoal: 'Моя цель — передать повседневное управление команде, чтобы уделять больше времени стратегии группы, наставничеству и инвестициям.',
    project1: 'Первый проект', projectText1: 'Здесь будет описана цель проекта.',
    project2: 'Второй проект', projectText2: 'Здесь будет описан мой вклад в проект.',
    project3: 'Третий проект', projectText3: 'Здесь будет описан результат проекта.',
    demo: 'Это тестовая форма. Сообщение никуда не отправляется.', fieldName: 'Ваше имя',
    fieldEmail: 'Электронная почта', fieldMessage: 'Ваше сообщение', send: 'Отправить',
    sampleEmail: 'Электронная почта (пример)', thanks: 'Спасибо!',
    errors: { name: 'Введите имя.', email: 'Введите адрес электронной почты.', message: 'Напишите сообщение.', invalidEmail: 'Введите корректный адрес электронной почты.' }
  },
  'kaa-Cyrl': {
    title: 'Бахытбай Ақполатов — жеке портфолио', nav: 'Тийкарғы мәзир', language: 'Сайт тили',
    menu: 'Мәзир', home: 'Бас бет', about: 'Мен ҳаққымда', projects: 'Жойбарлар', contact: 'Байланысыў',
    name: 'Бахытбай Ақполатов', role: 'Исбилермен, оқытыўшы ҳәм устаз',
    bioIntro: 'Мен — Бахытбай Ақполатов, исбилермен, оқытыўшы ҳәм устаз. Нөкисте жасайман ҳәм ислеймен. BDA Holding компаниялар топарының ийесимен. 2025-жылы экономика бойынша PhD диссертациямды қорғадым.',
    bioTeaching: 'Қарақалпақ мәмлекетлик университетинде экономика қәнигелиги бойынша билим алдым. 1999-жылдан берли сол университеттиң экономика факультетинде сабақ беремен. «Исбилерменлик тийкарлары» курсын қарақалпақ тилинде оқытаман. Сабақларымда исбилерменлик тәжирийбемнен мысаллар келтиремен. Сондай-ақ, исбилерменлерге устазлық етемен.',
    bioGoal: 'Ҳәзирги мақсетим — күнделикли басқарыўды командаға тапсырып, компаниялар топарының стратегиясына, исбилерменлерге устазлық етиўге ҳәм инвестицияларға көбирек ўақыт ажыратыў.',
    project1: 'Биринши жойбар', projectText1: 'Бул жерге жойбардың мақсети жазылады.',
    project2: 'Екинши жойбар', projectText2: 'Бул жерге жойбарға қосқан үлесим жазылады.',
    project3: 'Үшинши жойбар', projectText3: 'Бул жерге жойбардың нәтийжеси жазылады.',
    demo: 'Бул сынақ формасы. Хабар ҳеш қай жерге жиберилмейди.', fieldName: 'Атыңыз',
    fieldEmail: 'Электрон почта мәнзилиңиз', fieldMessage: 'Хабарыңыз', send: 'Жибериў',
    sampleEmail: 'Электрон почта (үлги)', thanks: 'Рахмет!',
    errors: { name: 'Атыңызды киргизиң.', email: 'Электрон почта мәнзилиңизди киргизиң.', message: 'Хабарыңызды жазың.', invalidEmail: 'Электрон почта мәнзилин дурыс киргизиң.' }
  }
};

let currentLanguage = 'uz';

function updateFormFeedback() {
  const copy = languages[currentLanguage];
  contactError.textContent = copy.errors[contactError.dataset.message] ?? '';
  contactStatus.textContent = contactStatus.dataset.sent ? copy.thanks : '';
}

function applyLanguage(language) {
  currentLanguage = Object.hasOwn(languages, language) ? language : 'uz';
  const copy = languages[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = copy.title;
  document.querySelector('#site-nav').setAttribute('aria-label', copy.nav);
  languageSelect.setAttribute('aria-label', copy.language);
  languageSelect.value = currentLanguage;
  for (const node of translatedNodes) node.textContent = copy[node.dataset.i18n];
  updateFormFeedback();
}

const storageKey = 'portfolio-language';
let savedLanguage;
try { savedLanguage = localStorage.getItem(storageKey); } catch { /* Storage may be unavailable. */ }
applyLanguage(savedLanguage);
languageSelect.addEventListener('change', () => {
  applyLanguage(languageSelect.value);
  try { localStorage.setItem(storageKey, currentLanguage); } catch { /* The switch still works. */ }
});

document.querySelector('#language-picker').hidden = false;
contactForm.hidden = false;
