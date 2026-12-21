(() => {
  'use strict';
  const screen = document.getElementById('ageScreen');
  const enter = document.getElementById('enterBtn');
  const leave = document.getElementById('leaveBtn');
  const menu = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');
  const main = document.getElementById('home');
  const background = document.querySelectorAll('body > header, body > main, body > footer');

  document.body.classList.add('locked');
  background.forEach(element => { element.inert = true; });
  enter.focus();

  screen.addEventListener('keydown', (event) => {
    if (screen.classList.contains('hidden') || event.key !== 'Tab') return;
    if (event.shiftKey && document.activeElement === enter) {
      event.preventDefault();
      leave.focus();
    } else if (!event.shiftKey && document.activeElement === leave) {
      event.preventDefault();
      enter.focus();
    }
  });

  enter.addEventListener('click', () => {
    screen.classList.add('hidden');
    document.body.classList.remove('locked');
    background.forEach(element => { element.inert = false; });
    main.focus();
  });

  leave.addEventListener('click', () => {
    window.location.replace('about:blank');
  });

  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  };

  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
