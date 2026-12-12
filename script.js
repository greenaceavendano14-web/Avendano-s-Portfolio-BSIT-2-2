/* =====================================================
   Portfolio of Greenace Avendano - script.js
   Features: mobile menu, dark mode, typing text, skill bars,
   form validation, back-to-top button
   ===================================================== */

// ----- 1. Mobile menu -----
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', function () {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
  menuBtn.textContent = isOpen ? '✕' : '☰';   // X when open, 3 lines when closed
});

// close the menu after clicking a link (for phones)
navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
    menuBtn.textContent = '☰';
  });
});

// ----- 2. Dark mode (remembers the choice) -----
const themeBtn = document.getElementById('themeBtn');

function setTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeBtn.textContent = isDark ? '☀️' : '🌙';
  try { localStorage.setItem('darkMode', isDark); } catch (e) { /* ignore if blocked */ }
}

let savedDark = false;
try { savedDark = localStorage.getItem('darkMode') === 'true'; } catch (e) {}
setTheme(savedDark);

themeBtn.addEventListener('click', function () {
  setTheme(!document.body.classList.contains('dark'));
});

// ----- 3. Typing effect in the hero -----
const words = ['BSIT student', 'DOST scholar', 'future developer', 'curious learner'];
const typedEl = document.getElementById('typed');
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const word = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }
  typedEl.textContent = word.substring(0, charIndex);

  let delay = deleting ? 50 : 100;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1500;                      // pause when the word is complete
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    delay = 400;
  }
  setTimeout(typeEffect, delay);
}
typeEffect();

// ----- 4. Skill bars fill up when you scroll to them -----
const fills = document.querySelectorAll('.fill');

const skillObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

fills.forEach(function (fill) { skillObserver.observe(fill); });

// ----- 5. Contact form validation -----
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const msgInput = document.getElementById('message');
const status = document.getElementById('formStatus');

// shows or clears an error under a field
function setError(input, errId, text) {
  document.getElementById(errId).textContent = text;
  input.classList.toggle('invalid', text !== '');
  return text === '';   // true if no error
}

form.addEventListener('submit', function (e) {
  e.preventDefault();           // stop the page from reloading
  status.textContent = '';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const nameOk = setError(nameInput, 'nameErr',
    nameInput.value.trim() === '' ? 'Please enter your name.' : '');
  const emailOk = setError(emailInput, 'emailErr',
    !emailPattern.test(emailInput.value.trim()) ? 'Please enter a valid email.' : '');
  const msgOk = setError(msgInput, 'msgErr',
    msgInput.value.trim().length < 10 ? 'Message should be at least 10 characters.' : '');

  if (nameOk && emailOk && msgOk) {
    // no backend, so open the email app with the message ready to send
    const subject = 'Portfolio message from ' + nameInput.value.trim();
    const body = msgInput.value.trim() + '\n\nFrom: ' + nameInput.value.trim() + ' (' + emailInput.value.trim() + ')';
    window.location.href = 'mailto:greenaceavendano14@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

    status.textContent = 'Thanks, ' + nameInput.value.trim() + '! Your email app should open now.';
    form.reset();
  }
});

// ----- 6. Back-to-top button + highlight current section in navbar -----
const topBtn = document.getElementById('topBtn');
const sections = document.querySelectorAll('main section');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function () {
  topBtn.classList.toggle('show', window.scrollY > 400);

  let current = 'home';
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 120) { current = sec.id; }
  });
  navAnchors.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

topBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ----- 7. Footer year -----
document.getElementById('year').textContent = new Date().getFullYear();
