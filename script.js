// ===== 프로젝트 목록: 여기만 고치면 카드가 바뀝니다 =====
// link 를 비워 두면 링크가 표시되지 않습니다.
const projects = [
  { title: '프로젝트 1', description: '프로젝트 설명을 적어주세요.', tags: ['ABC'], link: '' },
  { title: '프로젝트 2', description: '프로젝트 설명을 적어주세요.', tags: ['BFFF'], link: '' },
  { title: '프로젝트 3', description: '프로젝트 설명을 적어주세요.', tags: ['ABC', 'BFFF'], link: '' },
];

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

const projectList = document.getElementById('project-list');
projects.forEach((project) => {
  const card = createElement('article', 'flex flex-col rounded-2xl border border-t-4 border-zinc-200 border-t-blue-600 bg-white p-6 shadow-md transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:border-t-blue-500 dark:bg-zinc-900');
  card.append(
    createElement('h3', 'text-lg font-semibold', project.title),
    createElement('p', 'mt-2 leading-relaxed text-zinc-600 dark:text-zinc-400', project.description)
  );

  const tags = createElement('ul', 'mt-6 flex flex-wrap gap-2');
  project.tags.forEach((tag) => {
    tags.append(createElement('li', 'rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300', tag));
  });
  card.append(tags);

  if (project.link) {
    const link = createElement('a', 'mt-5 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400', '자세히 보기');
    link.href = project.link;
    link.target = '_blank';
    link.rel = 'noopener';
    card.append(link);
  }
  projectList.append(card);
});

// ===== 다크 모드 =====
document.getElementById('theme-toggle').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// ===== 모바일 메뉴 =====
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

// ===== 스크롤하면 섹션 나타내기 =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));

// ===== 현재 보고 있는 섹션을 메뉴에 표시 =====
const navLinks = document.querySelectorAll('.nav-link');
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = [...navLinks].find((item) => item.hash === `#${entry.target.id}`);
    if (link) link.classList.toggle('active', entry.isIntersecting);
  });
}, { rootMargin: '-45% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((section) => activeObserver.observe(section));

// ===== 번호 복사 =====
const copyButton = document.getElementById('copy-phone');
const phone = document.getElementById('phone');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(phone.textContent);
    copyButton.textContent = '복사했습니다';
  } catch (e) {
    // 복사가 막힌 환경에서는 번호를 선택해 직접 복사할 수 있게 합니다.
    getSelection().selectAllChildren(phone);
    copyButton.textContent = 'Ctrl+C로 복사하세요';
  }
  setTimeout(() => { copyButton.textContent = '번호 복사'; }, 2000);
});

document.getElementById('year').textContent = new Date().getFullYear();
