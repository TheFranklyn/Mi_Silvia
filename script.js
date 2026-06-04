/* =====================================================
   MI SILVIA - JavaScript Romántico
   Estrellas, Pájaros, Corazones, Destellos
   ===================================================== */

// =========================================================
// 1. CANVAS DE ESTRELLAS CENTELLEANTES
// =========================================================
(function initStars() {
  const canvas = document.getElementById('starsCanvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Crear estrellas
  function createStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        radius: Math.random() * 1.8 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.015 + 0.005,
        dir: Math.random() < 0.5 ? 1 : -1,
        color: pickStarColor(),
      });
    }
  }

  function pickStarColor() {
    const colors = ['#ffffff', '#ffb3d9', '#ffd700', '#c9b8ff', '#ffe0f0'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  createStars(280);

  // Estrella fugaz
  function createShootingStar() {
    return {
      x: Math.random() * W * 0.8,
      y: Math.random() * H * 0.4,
      length: Math.random() * 150 + 80,
      speed: Math.random() * 10 + 7,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
      alpha: 1,
      trail: [],
    };
  }

  function drawStar(s) {
    s.alpha += s.speed * s.dir;
    if (s.alpha >= 1) { s.alpha = 1; s.dir = -1; }
    if (s.alpha <= 0) { s.alpha = 0; s.dir = 1; }

    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = s.color;
    ctx.shadowColor = s.color;
    ctx.shadowBlur = s.radius * 3;

    // Dibujar estrella de 4 puntas
    const size = s.radius;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y - size * 3);
    ctx.lineTo(s.x + size * 0.7, s.y - size * 0.7);
    ctx.lineTo(s.x + size * 3, s.y);
    ctx.lineTo(s.x + size * 0.7, s.y + size * 0.7);
    ctx.lineTo(s.x, s.y + size * 3);
    ctx.lineTo(s.x - size * 0.7, s.y + size * 0.7);
    ctx.lineTo(s.x - size * 3, s.y);
    ctx.lineTo(s.x - size * 0.7, s.y - size * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawShootingStar(s) {
    s.x += Math.cos(s.angle) * s.speed;
    s.y += Math.sin(s.angle) * s.speed;
    s.alpha -= 0.022;

    const grad = ctx.createLinearGradient(
      s.x, s.y,
      s.x - Math.cos(s.angle) * s.length,
      s.y - Math.sin(s.angle) * s.length
    );
    grad.addColorStop(0, `rgba(255, 235, 245, ${s.alpha})`);
    grad.addColorStop(0.4, `rgba(255, 180, 220, ${s.alpha * 0.6})`);
    grad.addColorStop(1, 'transparent');

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.shadowColor = '#ffb3d9';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - Math.cos(s.angle) * s.length, s.y - Math.sin(s.angle) * s.length);
    ctx.stroke();
    ctx.restore();
  }

  let shootingTimer = 0;

  function animateStars() {
    ctx.clearRect(0, 0, W, H);

    // Fondo degradado profundo
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0,   '#0a0015');
    bgGrad.addColorStop(0.5, '#120025');
    bgGrad.addColorStop(1,   '#0d0020');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Nebulosas de color
    drawNebula(ctx, W * 0.2, H * 0.3, 300, 'rgba(233,30,140,0.06)');
    drawNebula(ctx, W * 0.75, H * 0.6, 250, 'rgba(123,31,162,0.07)');
    drawNebula(ctx, W * 0.5, H * 0.15, 200, 'rgba(255,110,180,0.05)');

    // Estrellas
    stars.forEach(drawStar);

    // Estrellas fugaces
    shootingTimer++;
    if (shootingTimer > 90 + Math.random() * 120) {
      shootingStars.push(createShootingStar());
      shootingTimer = 0;
    }
    shootingStars = shootingStars.filter(s => s.alpha > 0);
    shootingStars.forEach(drawShootingStar);

    requestAnimationFrame(animateStars);
  }

  function drawNebula(ctx, x, y, r, color) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  animateStars();
})();


// =========================================================
// 2. PÁJAROS ANIMADOS (SVG)
// =========================================================
(function initBirds() {
  const container = document.getElementById('birdsContainer');
  const BIRD_COUNT = 12;
  const hearts = ['💗','💕','💖'];

  // SVG de pájaro simplificado (forma de paloma/colibrí)
  function birdSVGPath() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 40">
      <g>
        <!-- Cuerpo -->
        <ellipse cx="38" cy="24" rx="18" ry="9" fill="currentColor"/>
        <!-- Cola -->
        <polygon points="56,24 72,16 68,28" fill="currentColor"/>
        <!-- Cabeza -->
        <circle cx="22" cy="18" r="9" fill="currentColor"/>
        <!-- Ojo -->
        <circle cx="18" cy="16" r="2" fill="#fff"/>
        <circle cx="17" cy="15.5" r="1" fill="#222"/>
        <!-- Pico -->
        <polygon points="13,17 5,14 13,21" fill="#ffd700"/>
        <!-- Ala superior -->
        <path d="M28,20 Q44,2 62,12 Q48,16 28,20Z" fill="currentColor" opacity="0.9"/>
        <!-- Ala inferior detalle -->
        <path d="M28,22 Q42,28 56,22" stroke="rgba(255,255,255,0.3)" stroke-width="1" fill="none"/>
        <!-- Corazoncito en el pecho -->
        <text x="33" y="29" font-size="9" fill="rgba(255,255,255,0.7)">❤</text>
      </g>
    </svg>`;
  }

  function spawnBird() {
    const bird = document.createElement('div');
    bird.className = 'bird-svg';

    const size = Math.random() * 45 + 28;
    const startY = Math.random() * 65 + 5; // 5% to 70% de la pantalla
    const duration = Math.random() * 14 + 18; // 18-32s
    const dy  = (Math.random() - 0.5) * 90;   // variación vertical
    const dy2 = (Math.random() - 0.5) * 90;

    bird.style.cssText = `
      width: ${size}px;
      height: auto;
      top: ${startY}%;
      left: 0;
      color: hsl(${Math.random() * 40 + 320}, 80%, ${Math.random() * 20 + 75}%);
      --dy: ${dy}px;
      --dy2: ${dy2}px;
      animation-duration: ${duration}s;
      animation-delay: ${Math.random() * duration * -1}s;
    `;
    bird.innerHTML = birdSVGPath();
    container.appendChild(bird);

    // Limpiar pájaros viejos
    setTimeout(() => {
      if (bird.parentNode) bird.parentNode.removeChild(bird);
    }, duration * 1000 + 2000);
  }

  // Crear pájaros iniciales
  for (let i = 0; i < BIRD_COUNT; i++) spawnBird();

  // Reponer pájaros
  setInterval(() => spawnBird(), 3500);
})();


// =========================================================
// 3. CORAZONES FLOTANTES
// =========================================================
(function initHearts() {
  const container = document.getElementById('heartsContainer');
  const heartEmojis = ['💖','💗','💕','💓','💞','💝','❤️','🩷','💘','💟'];
  const specialHearts = ['💖','💗'];

  function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';

    const size  = Math.random() * 28 + 14;
    const left  = Math.random() * 95 + 2;
    const dur   = Math.random() * 8 + 8;
    const delay = Math.random() * 5;
    const spin  = (Math.random() - 0.5) * 40;

    // Más probabilidad de corazones especiales
    const emoji = Math.random() < 0.4
      ? specialHearts[Math.floor(Math.random() * specialHearts.length)]
      : heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    heart.style.cssText = `
      left: ${left}%;
      font-size: ${size}px;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      filter: drop-shadow(0 0 ${size * 0.3}px rgba(233,30,140,0.7));
    `;
    heart.textContent = emoji;
    container.appendChild(heart);

    setTimeout(() => {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, (dur + delay) * 1000 + 500);
  }

  // Corazones iniciales
  for (let i = 0; i < 25; i++) {
    setTimeout(() => spawnHeart(), i * 300);
  }

  // Reponer continuamente
  setInterval(() => spawnHeart(), 600);
})();


// =========================================================
// 4. DESTELLOS (SPARKLES)
// =========================================================
(function initSparkles() {
  const container = document.getElementById('sparklesContainer');
  const sparkleColors = ['#ffd700', '#ffb3d9', '#ffffff', '#c9b8ff', '#ff6eb4'];

  function spawnSparkle() {
    const sp = document.createElement('div');
    sp.className = 'sparkle';

    const size   = Math.random() * 5 + 3;
    const left   = Math.random() * 97 + 1;
    const top    = Math.random() * 97 + 1;
    const dur    = Math.random() * 2.5 + 1.5;
    const delay  = Math.random() * 3;
    const color  = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];

    sp.style.cssText = `
      left: ${left}%;
      top: ${top}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 2}px ${size}px ${color}88;
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
    `;
    sp.style.setProperty('--color', color);
    container.appendChild(sp);

    setTimeout(() => {
      if (sp.parentNode) sp.parentNode.removeChild(sp);
    }, (dur + delay) * 1000 + 200);
  }

  // Destellos iniciales
  for (let i = 0; i < 55; i++) {
    setTimeout(() => spawnSparkle(), i * 80);
  }

  // Reponer
  setInterval(() => spawnSparkle(), 300);
})();


// =========================================================
// 5. CONTADOR DE TIEMPO
// =========================================================
(function initCounter() {
  // Fecha de inicio del enamoramiento (ajusta si quieres)
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - 30); // Hace exactamente 30 días

  function updateCounter() {
    const now  = new Date();
    const diff = now - startDate;

    const totalSeconds = Math.floor(diff / 1000);
    const totalMinutes = Math.floor(diff / 1000 / 60);
    const totalHours   = Math.floor(diff / 1000 / 60 / 60);
    const totalDays    = Math.floor(diff / 1000 / 60 / 60 / 24);

    const dEl = document.getElementById('days');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');

    if (dEl) dEl.textContent = totalDays;
    if (hEl) hEl.textContent = totalHours.toLocaleString();
    if (mEl) mEl.textContent = totalMinutes.toLocaleString();
  }

  updateCounter();
  setInterval(updateCounter, 60000);
})();


// =========================================================
// 6. INTERACCIÓN: Clic produce explosión de corazones
// =========================================================
(function initClickEffect() {
  document.addEventListener('click', function(e) {
    const emojis = ['💖','💗','💕','✨','🌸','💫','⭐'];
    const count  = 10;

    for (let i = 0; i < count; i++) {
      const el   = document.createElement('div');
      const angle = (i / count) * Math.PI * 2;
      const dist  = 60 + Math.random() * 80;
      const dx    = Math.cos(angle) * dist;
      const dy    = Math.sin(angle) * dist;
      const size  = Math.random() * 20 + 14;

      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top:  ${e.clientY}px;
        font-size: ${size}px;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        opacity: 1;
        filter: drop-shadow(0 0 8px rgba(233,30,140,0.9));
      `;
      document.body.appendChild(el);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`;
          el.style.opacity   = '0';
        });
      });

      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 950);
    }
  });
})();


// =========================================================
// 7. ANIMACIÓN DE ENTRADA - Intersection Observer
// =========================================================
(function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reason-card, .promise-item').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
  });
})();


// =========================================================
// 8. TÍTULO ANIMADO EN LA PESTAÑA
// =========================================================
(function animateTabTitle() {
  const frames = ['💖 Silvia 💖', '💗 Te Amo 💗', '💕 1 Mes 💕', '✨ Siempre ✨', '🌹 Mi Amor 🌹'];
  let i = 0;
  setInterval(() => {
    document.title = frames[i % frames.length];
    i++;
  }, 1200);
})();


// =========================================================
// 9. MÚSICA DE FONDO (con autoplay silenciado al inicio)
// =========================================================
(function initMusicButton() {
  const btn = document.createElement('button');
  btn.id = 'musicBtn';
  btn.innerHTML = '🎵';
  btn.title = 'Reproducir/Pausar música romántica';
  btn.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    z-index: 9999;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    border: 2px solid rgba(255,110,180,0.5);
    background: linear-gradient(135deg, rgba(233,30,140,0.4), rgba(123,31,162,0.5));
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    backdrop-filter: blur(10px);
    box-shadow: 0 0 20px rgba(233,30,140,0.4);
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.15)';
    btn.style.boxShadow = '0 0 35px rgba(233,30,140,0.7)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
    btn.style.boxShadow = '0 0 20px rgba(233,30,140,0.4)';
  });
  // Nota: para música real, reemplaza la URL con un archivo MP3 tuyo
  // const audio = new Audio('tu-cancion-romantica.mp3');
  // audio.loop = true;
  // btn.addEventListener('click', () => {
  //   if (audio.paused) { audio.play(); btn.innerHTML = '⏸'; }
  //   else { audio.pause(); btn.innerHTML = '🎵'; }
  // });
  document.body.appendChild(btn);
})();
