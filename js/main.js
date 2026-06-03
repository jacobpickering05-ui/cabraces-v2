/* ============================================
   MAIN.JS — California Braces V2
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── STICKY NAV ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('solid', window.scrollY > 60);
  });

  /* ── MOBILE MENU ── */
  const ham      = document.getElementById('ham');
  const navLinks = document.getElementById('navlinks');
  ham.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ── SCROLL REVEAL ── */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('on'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.rv').forEach(el => observer.observe(el));

  /* ── HORIZONTAL SCROLL — Treatments ── */
  setupHScroll('treatScroll', 'treatPrev', 'treatNext', 360);

  /* ── HORIZONTAL SCROLL — Locations ── */
  setupHScroll('locScroll', 'locPrev', 'locNext', 320);

  function setupHScroll(trackId, prevId, nextId, amount) {
    const track = document.getElementById(trackId);
    const prev  = document.getElementById(prevId);
    const next  = document.getElementById(nextId);
    if (!track) return;

    next && next.addEventListener('click', () => { track.scrollBy({ left: amount, behavior: 'smooth' }); });
    prev && prev.addEventListener('click', () => { track.scrollBy({ left: -amount, behavior: 'smooth' }); });

    /* Drag to scroll */
    let isDown = false, startX, scrollLeft;
    track.addEventListener('mousedown', e => {
      isDown = true;
      track.classList.add('dragging');
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });
    track.addEventListener('mouseleave', () => { isDown = false; track.classList.remove('dragging'); });
    track.addEventListener('mouseup',    () => { isDown = false; track.classList.remove('dragging'); });
    track.addEventListener('mousemove',  e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      track.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });

    /* Touch scroll */
    let touchStartX, touchScrollLeft;
    track.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].pageX;
      touchScrollLeft = track.scrollLeft;
    }, { passive: true });
    track.addEventListener('touchmove', e => {
      const x = e.touches[0].pageX;
      track.scrollLeft = touchScrollLeft - (x - touchStartX);
    }, { passive: true });
  }

  /* ── FORM SUBMIT ── */
  const formBtn = document.getElementById('form-submit');
  if (formBtn) {
    formBtn.addEventListener('click', () => {
      const name  = document.getElementById('f-fname').value.trim();
      const phone = document.getElementById('f-phone').value.trim();
      if (!name || !phone) {
        formBtn.style.background = '#7A2020';
        formBtn.textContent = 'Please enter your name and phone number.';
        setTimeout(() => {
          formBtn.style.background = '';
          formBtn.textContent = 'Request My Free Consultation →';
        }, 3000);
        return;
      }
      formBtn.textContent = '✓ Received — we\'ll be in touch within 1 business day!';
      formBtn.style.background = '#2A5C2E';
      formBtn.disabled = true;
    });
  }

});
