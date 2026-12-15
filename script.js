/* ======================================================
   Plus Studio - script.js
   1. Settings                4. Portfolio video players
   2. Mobile menu             5. WhatsApp buttons + form
   3. Scroll animation + counters
   ====================================================== */

/* ---------- 1. SETTINGS ---------- */
const WA_NUMBER = '919343045435';   // 91 ke saath, bina + ya space

/* ---------- 2. MOBILE MENU ---------- */
const mb = document.getElementById('mb');
const nl = document.getElementById('nl');
mb.addEventListener('click', () => {
  const open = nl.classList.toggle('open');
  mb.setAttribute('aria-expanded', open);
});
nl.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nl.classList.remove('open');
    mb.setAttribute('aria-expanded', 'false');
  }
});

/* ---------- 3 + 4. SCROLL ANIMATION + COUNTERS ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const nums = document.querySelectorAll('[data-n]');
const reveals = document.querySelectorAll('.rv');

function finalText(el) {
  return (el.dataset.prefix || '') + Number(el.dataset.n).toLocaleString('en-IN') + (el.dataset.s || '');
}

function count(el) {
  const target = +el.dataset.n;
  let start = null;
  el.classList.add('counting');
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / 1400, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (el.dataset.prefix || '') +
      Math.round(target * eased).toLocaleString('en-IN') +
      (p === 1 ? (el.dataset.s || '') : '');
    if (p < 1) requestAnimationFrame(step);
    else el.classList.remove('counting');
  }
  requestAnimationFrame(step);
}

function setRevealDelay(el) {
  const siblings = Array.from(el.parentElement.children).filter(child => child.classList.contains('rv'));
  const index = siblings.indexOf(el);
  el.style.setProperty('--reveal-delay', Math.min(Math.max(index, 0), 6) * 75 + 'ms');
}

let revealObserver = null;
if (reduce || !('IntersectionObserver' in window)) {
  nums.forEach(e => e.textContent = finalText(e));
  reveals.forEach(e => e.classList.add('in'));
} else {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); revealObserver.unobserve(x.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(e => {
    setRevealDelay(e);
    revealObserver.observe(e);
  });

  const io2 = new IntersectionObserver((entries) => {
    entries.forEach(x => {
      if (x.isIntersecting) { count(x.target); io2.unobserve(x.target); }
    });
  });
  nums.forEach(e => io2.observe(e));
}


/* ======================================================
   5. PORTFOLIO - APNE VIDEOS YAHAN ADD KARO
   ------------------------------------------------------
   Numbered image/video pairs share the same number; the landscape pair is marked wide.
   ====================================================== */

const PORTFOLIO = [
  {
    title: 'Master AI',
    url: 'https://youtube.com/shorts/H8udFMnnOlA?feature=share',
    thumb: 'images/image 1 portfolio.png'
  },
  {
    title: 'Master AI',
    url: 'https://youtube.com/shorts/BVJbbavypHg?feature=share',
    thumb: 'images/image 2 portfolio.png'
  },
  {
    title: 'GuppShupp AI',
    url: 'https://youtube.com/shorts/DikrGMCxcSM?feature=share',
    thumb: 'images/image 3 portfolio.png'
  },
  {
    title: 'Youtube Short P.Ad',
    url: 'https://youtube.com/shorts/BeYLAI1eivs?feature=share',
    thumb: 'images/image 4 portfolio.png'
  },
  {
    title: 'Product AD',
    url: 'https://youtube.com/shorts/RDMWIqyU4eU?feature=share',
    thumb: 'images/image 5 portfolio.png'
  },
  {
    title: 'Product Compare',
    url: 'https://youtube.com/shorts/0kvOEkhd6uM?feature=share',
    thumb: 'images/image 6 portfolio.png'
  },
  {
    title: 'SpeakX AI',
    url: 'https://youtube.com/shorts/gy2KreJmXA0?feature=share',
    thumb: 'images/image 7 portfoliio.png'
  },
  {
    title: 'Product Compare Only AI',
    url: 'videos/video long 1 portfolio.mp4',
    thumb: 'images/long image 1 portfolio.png',
    wide: true
  }
];


const grid = document.getElementById('workGrid');
const dlg = document.getElementById('vm');
const vb = document.getElementById('vb');

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function openVideo(url, poster, wide) {
  vb.className = wide ? 'wide' : '';
  const youtubeMatch = String(url).match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/);
  if (youtubeMatch) {
    const embedUrl = 'https://www.youtube-nocookie.com/embed/' + youtubeMatch[1] + '?autoplay=1&playsinline=1&rel=0';
    vb.innerHTML = '<iframe src="' + embedUrl + '" title="YouTube video player" ' +
      'allow="autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>';
  } else {
    vb.innerHTML = '<video src="' + esc(encodeURI(url)) + '" poster="' + esc(encodeURI(poster || '')) +
      '" controls autoplay muted playsinline preload="metadata"></video>';
  }
  if (dlg.showModal) dlg.showModal();
  else dlg.setAttribute('open', '');

  const video = vb.querySelector('video');
  if (!video) return;
  video.load();
  video.play().catch(() => {
    // Browsers may block autoplay even for muted videos; the native controls remain usable.
  });
  video.addEventListener('error', () => {
    vb.innerHTML = '<p class="video-error">This video could not be loaded. Please try another video or open the site through a local web server.</p>';
  });
}

document.querySelectorAll('.stage .ph').forEach(button => {
  button.addEventListener('click', () => {
    openVideo(button.dataset.video, button.querySelector('img').getAttribute('src'));
  });
});

function renderWork() {
  grid.innerHTML = PORTFOLIO.map((v, i) => {
    return '<button class="w rv' + (v.wide ? ' wide' : '') + '" data-i="' + i +
      '" style="background-image:url(\'' + esc(v.thumb) + '\')" aria-label="Play ' +
      esc(v.title) + ' ' + (i + 1) + '">' +
      '<span class="pl" aria-hidden="true"></span><div><h3>' + esc(v.title) +
      '</h3></div></button>';
  }).join('');
  grid.querySelectorAll('.rv').forEach(el => {
    if (reduce || !revealObserver) el.classList.add('in');
    else {
      setRevealDelay(el);
      revealObserver.observe(el);
    }
  });
}
renderWork();

/* Video popup kholna / band karna */
grid.addEventListener('click', (e) => {
  const card = e.target.closest('.w[data-i]');
  if (!card) return;
  const video = PORTFOLIO[+card.dataset.i];
  openVideo(video.url, video.thumb, video.wide);
});
function closeVideo() {
  vb.innerHTML = '';
  if (dlg.open) dlg.close();
  else dlg.removeAttribute('open');
}
document.getElementById('vc').addEventListener('click', closeVideo);
dlg.addEventListener('click', (e) => { if (e.target === dlg) closeVideo(); });
dlg.addEventListener('close', () => { vb.innerHTML = ''; });

/* ---------- 7. WHATSAPP BUTTONS + FORM ---------- */
function waLink(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }

// Contact form
document.getElementById('f').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const name = document.getElementById('n').value.trim();
  const out = document.getElementById('msg');
  if (!name) { out.textContent = 'Please enter your name.'; return; }
  const qty = document.getElementById('q').value.trim();
  const text =
    'Hi Plus Studio, I am ' + name +
    '. I need: ' + document.getElementById('s').value +
    '. Script: ' + document.getElementById('sc').value +
    (qty ? '. Videos: ' + qty : '') +
    '. Details: ' + document.getElementById('m').value.trim();
  out.textContent = 'Opening WhatsApp with your message…';
  window.open(waLink(text), '_blank', 'noopener');
});

/* PLUS STUDIO - AUTOMATIC HERO PHONE SLIDER */

document.addEventListener("DOMContentLoaded", function () {

    const stage = document.querySelector(".stage");

    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const phones = Array.from(
        stage.querySelectorAll(".ph")
    );

    if (phones.length !== 3) return;

    function rotatePhones() {

        phones.forEach(function (phone) {

            const currentPosition = phone.dataset.pos;

            if (currentPosition === "left") {
                phone.dataset.pos = "front";
            }

            else if (currentPosition === "front") {
                phone.dataset.pos = "right";
            }

            else if (currentPosition === "right") {
                phone.dataset.pos = "left";
            }

        });

    }

    // Change phone positions every 3 seconds
    setInterval(rotatePhones, 3000);

});
