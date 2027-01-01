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
    // Attribute only an unambiguous Instagram source; default to website/organic.
    const sources = new URLSearchParams(window.location.search).getAll('src');
    const destination = sources.length === 1 && sources[0] === 'instagram'
      ? 'https://www.fanvue.com/sophielaneai/fv-2'
      : 'https://www.fanvue.com/sophielaneai/fv-1';
    document.querySelectorAll('a[data-fanvue-cta]').forEach(link => {
      link.href = destination;
    });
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


(() => {
  const dialog = document.getElementById('photoDialog');
  const full = document.getElementById('photoFull');
  const title = document.getElementById('photoDialogTitle');
  let trigger = null;
  document.querySelectorAll('.photo-open').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      trigger = button;
      full.src = img.src;
      full.alt = img.alt;
      title.textContent = button.dataset.title;
      dialog.showModal();
      dialog.querySelector('.photo-close').focus();
    });
  });
  dialog.querySelector('.photo-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (trigger) trigger.focus(); });
})();
