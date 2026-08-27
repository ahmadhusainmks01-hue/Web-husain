document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. LOADING SCREEN & CONFETTI EFEK
     ========================================== */
  const loadingScreen = document.getElementById('loading-screen');
  const loaderBar = document.getElementById('loaderBar');
  const loaderText = document.getElementById('loaderText');
  let progress = 0;

  const loadingInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadingInterval);
      setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        initConfetti(); // Jalankan salju/konfeti merah putih
      }, 300);
    }
    loaderBar.style.width = `${progress}%`;
    loaderText.innerText = `${progress}%`;
  }, 60);

  /* ==========================================
     2. CONFETTI / SALJU MERAH PUTIH
     ========================================== */
  function initConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const colors = ['#E60023', '#FFFFFF', '#B3001B'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: Math.random() * 7 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 1,
        speedX: Math.random() * 2 - 1,
        opacity: Math.random() * 0.8 + 0.2
      });
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y > height) {
          p.y = -10;
          p.x = Math.random() * width;
        }
      });
      requestAnimationFrame(render);
    }
    render();

    // Hentikan konfeti setelah 6 detik agar tidak memberatkan performa
    setTimeout(() => {
      canvas.style.display = 'none';
    }, 6000);
  }

  /* ==========================================
     3. NAVBAR SCROLL & HAMBURGER MENU
     ========================================== */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
    updateProgressBar();
    toggleBackToTopBtn();
  });

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  function updateActiveNavLink() {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  }

  /* ==========================================
     4. CURSOR GLOW & SCROLL PROGRESS
     ========================================== */
  const cursorGlow = document.getElementById('cursorGlow');
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  function updateProgressBar() {
    const progressBar = document.getElementById('progressBar');
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / totalHeight) * 100;
    progressBar.style.width = `${progress}%`;
  }

  /* ==========================================
     5. TYPING ANIMATION (HERO)
     ========================================== */
  const typingText = document.getElementById('typingText');
  const phrases = [
    'Selamat datang di website pribadi saya.',
    'Siswa X.PPLG2 SMK.',
    'UI/UX Enthusiast & Web Developer.'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typingText.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentPhrase.length) {
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }
  type();

  /* ==========================================
     6. PARTIKEL HERO SECTION
     ========================================== */
  const particleCanvas = document.getElementById('particleCanvas');
  const pCtx = particleCanvas.getContext('2d');
  let pWidth = (particleCanvas.width = particleCanvas.parentElement.clientWidth);
  let pHeight = (particleCanvas.height = particleCanvas.parentElement.clientHeight);

  const particlesArray = [];
  for (let i = 0; i < 40; i++) {
    particlesArray.push({
      x: Math.random() * pWidth,
      y: Math.random() * pHeight,
      radius: Math.random() * 3 + 1,
      color: Math.random() > 0.5 ? 'rgba(230,0,35,0.3)' : 'rgba(255,255,255,0.6)',
      vx: Math.random() * 1 - 0.5,
      vy: Math.random() * 1 - 0.5
    });
  }

  function animateParticles() {
    pCtx.clearRect(0, 0, pWidth, pHeight);
    particlesArray.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > pWidth) p.vx *= -1;
      if (p.y < 0 || p.y > pHeight) p.vy *= -1;

      pCtx.beginPath();
      pCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      pCtx.fillStyle = p.color;
      pCtx.fill();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ==========================================
     7. DIGITAL CLOCK & CALENDAR
     ========================================== */
  function updateClockAndCalendar() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('digitalClock').innerText = `${hours}:${minutes}:${seconds}`;

    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    document.getElementById('calendarDate').innerText = `${day}/${month}/${year}`;
  }
  setInterval(updateClockAndCalendar, 1000);
  updateClockAndCalendar();

  /* ==========================================
     8. DARK MODE TOGGLE & AUDIO PLAYER
     ========================================== */
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeToggleBtn.querySelector('.icon').innerText = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  });

  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const bgMusic = document.getElementById('bgMusic');
  let isPlaying = false;

  audioToggleBtn.addEventListener('click', () => {
    if (isPlaying) {
      bgMusic.pause();
      audioToggleBtn.querySelector('.icon').innerText = '🎵';
    } else {
      bgMusic.play().catch(() => {});
      audioToggleBtn.querySelector('.icon').innerText = '⏸️';
    }
    isPlaying = !isPlaying;
  });

  /* ==========================================
     9. LIGHTBOX GALLERY
     ========================================== */
  const viewBtns = document.querySelectorAll('.view-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const imgSrc = btn.getAttribute('data-img');
      lightboxImg.src = imgSrc;
      lightbox.classList.add('active');
    });
  });

  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
      lightbox.classList.remove('active');
    }
  });

  /* ==========================================
     10. RIPPLE BUTTON EFFECT
     ========================================== */
  const rippleBtns = document.querySelectorAll('.ripple');
  rippleBtns.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const circle = document.createElement('span');
      const diameter = Math.max(this.clientWidth, this.clientHeight);
      const radius = diameter / 2;

      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;
      circle.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;
      circle.classList.add('ripple-effect');

      const existingRipple = this.querySelector('.ripple-effect');
      if (existingRipple) existingRipple.remove();

      this.appendChild(circle);
    });
  });

  /* ==========================================
     11. FORM VALIDATION & SHARE WEBSITE
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    document.getElementById('nameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('messageError').innerText = '';

    if (name.value.trim() === '') {
      document.getElementById('nameError').innerText = 'Nama tidak boleh kosong.';
      isValid = false;
    }

    if (email.value.trim() === '' || !email.value.includes('@')) {
      document.getElementById('emailError').innerText = 'Email tidak valid.';
      isValid = false;
    }

    if (message.value.trim() === '') {
      document.getElementById('messageError').innerText = 'Pesan tidak boleh kosong.';
      isValid = false;
    }

    if (isValid) {
      document.getElementById('formSuccess').style.display = 'block';
      contactForm.reset();
      setTimeout(() => {
        document.getElementById('formSuccess').style.display = 'none';
      }, 4000);
    }
  });

  const shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({
        title: 'Portofolio Husain',
        text: 'Lihat portofolio pribadi Husain dari X.PPLG2!',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Tautan website berhasil disalin ke clipboard!');
    }
  });

  /* ==========================================
     12. SCROLL REVEAL & PROGRESS BAR ANIMATION
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  const skillFills = document.querySelectorAll('.progress-bar-fill');

  function checkScrollReveal() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach((el) => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });

    // Progress Bar Animation
    skillFills.forEach((fill) => {
      const fillTop = fill.getBoundingClientRect().top;
      if (fillTop < triggerBottom) {
        const targetWidth = fill.getAttribute('data-progress');
        fill.style.width = `${targetWidth}%`;
      }
    });
  }

  window.addEventListener('scroll', checkScrollReveal);
  checkScrollReveal(); // Run initially

  /* ==========================================
     13. BACK TO TOP BUTTON
     ========================================== */
  const backToTopBtn = document.getElementById('backToTop');
  function toggleBackToTopBtn() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});
