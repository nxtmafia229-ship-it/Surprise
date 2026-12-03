/* ============================================================
   CUSTOMIZATION CONFIG — YAHAN SE EASY EDIT KAREIN ✨
   ============================================================ */
const SURPRISE_CONFIG = {
  recipientName: '', // Optional: e.g. 'Ananya' (empty rakhoge toh general cute text rahega)
  welcome: {
    title: 'Heyyy! 👀',
    subtitle: 'Ek chhoti si surprise hai tumhare liye...',
    buttonText: 'Open Karo ✨'
  },
  envelope: {
    promptText: 'Isko open karne ke liye tap karo 💌'
  },
  letter: {
    headerLabel: 'A Little Note For You 💌',
    message: `Heyyy! 💗

Pata nahi kyun, bas aaj mann kiya ki tumhare liye kuch alag aur special banaya jaye.

Koi birthday nahi, koi special occasion nahi...

Bas aise hi, tumhare face par ek chhoti si smile lane ke liye.

I hope ye little surprise tumhara din thoda aur beautiful bana de. 🌷

So... keep smiling! ✨`,
    typingSpeedMs: 36,
    nextButtonText: 'Aage Dekho ✨'
  },
  final: {
    kicker: 'Ek chhoti si baat...',
    quote: 'Life mein hamesha khush rehna, kyunki tumhari smile bahut special hai. 💗',
    closing: "That's it! Bas itna sa surprise tha tumhare liye. 🌸",
    replayButtonText: 'Once Again? ✨',
    closeButtonText: 'Close Surprise 💌'
  },
  secret: {
    title: 'Hehe! 😂💗',
    message: `Waittt! Itni jaldi jaa rahi ho? 😂 Ek last baat...

Tumhe shayad ye website kuch seconds mein bhool jaaye, but I hope isse dekhkar jo smile aayi hogi, woh thodi der aur rahegi.

And haan...
You just made someone's random day a little more special, without even knowing it. 💗🥹`,
    okButtonText: 'Okayyy, Smile! 😊✨'
  },
  audio: {
    defaultVolume: 0.65,
    musicFile: 'assets/music/bg-music.mp3',
    sounds: {
      intro: 'assets/sounds/intro.mp3',
      pop: 'assets/sounds/pop.mp3',
      click: 'assets/sounds/click.mp3',
      flap: 'assets/sounds/flap.mp3',
      paper: 'assets/sounds/paper.mp3',
      type: 'assets/sounds/type.mp3',
      sparkle: 'assets/sounds/sparkle.mp3',
      whoosh: 'assets/sounds/whoosh.mp3',
      chime: 'assets/sounds/chime.mp3',
      confetti: 'assets/sounds/confetti.mp3'
    }
  }
};

/* ============================================================
   APPLICATION STATE & INITIALIZATION
   ============================================================ */
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const audio = new window.SurpriseAudioManager(SURPRISE_CONFIG.audio);

  const state = {
    currentScreen: 'welcome',
    envelopeOpened: false,
    typingTimer: null,
    isTyping: false,
    confettiTimer: null
  };

  // DOM References
  const screens = {
    welcome: document.getElementById('screen-welcome'),
    envelope: document.getElementById('screen-envelope'),
    letter: document.getElementById('screen-letter'),
    final: document.getElementById('screen-final')
  };

  const welcomeTitle = document.getElementById('welcome-title');
  const welcomeSubtitle = document.getElementById('welcome-subtitle');
  const btnStart = document.getElementById('btn-start');
  const envelopePrompt = document.getElementById('envelope-prompt');
  const letterHeaderLabel = document.getElementById('letter-header-label');
  const letterPaper = document.getElementById('letter-paper');
  const letterTextEl = document.getElementById('letter-text');
  const btnSkipTyping = document.getElementById('btn-skip-typing');
  const btnToFinal = document.getElementById('btn-to-final');
  const finalKicker = document.getElementById('final-kicker');
  const finalQuote = document.getElementById('final-quote');
  const finalClosing = document.getElementById('final-closing');
  const btnReplay = document.getElementById('btn-replay');
  const btnCloseSurprise = document.getElementById('btn-close-surprise');
  const secretModal = document.getElementById('secret-modal');
  const secretModalCard = document.getElementById('secret-modal-card');
  const secretTitle = document.getElementById('secret-title');
  const secretMessage = document.getElementById('secret-message');
  const btnSecretOk = document.getElementById('btn-secret-ok');
  const lightRays = document.getElementById('light-rays');

  const btnSfxToggle = document.getElementById('btn-sfx-toggle');
  const btnMusicToggle = document.getElementById('btn-music-toggle');
  const volumeSlider = document.getElementById('volume-slider');
  const floatingDecor = document.getElementById('floating-decor');

  // Apply Config Texts
  function applyConfig() {
    const nameSuffix = SURPRISE_CONFIG.recipientName ? ` ${SURPRISE_CONFIG.recipientName}` : '';
    welcomeTitle.innerHTML = '';
    const titleRaw = SURPRISE_CONFIG.welcome.title.replace('!', `${nameSuffix}!`);
    welcomeTitle.innerHTML = titleRaw.replace(/([\u{1F300}-\u{1FAFF}\u2600-\u27BF]+)/gu, '<span class="emoji-fix">$1</span>');
    welcomeSubtitle.textContent = SURPRISE_CONFIG.welcome.subtitle;
    btnStart.textContent = SURPRISE_CONFIG.welcome.buttonText;
    envelopePrompt.textContent = SURPRISE_CONFIG.envelope.promptText;
    letterHeaderLabel.textContent = SURPRISE_CONFIG.letter.headerLabel;
    btnToFinal.textContent = SURPRISE_CONFIG.letter.nextButtonText;
    finalKicker.textContent = SURPRISE_CONFIG.final.kicker;
    finalQuote.innerHTML = SURPRISE_CONFIG.final.quote.replace(/([\u{1F300}-\u{1FAFF}\u2600-\u27BF]+)/gu, '<span class="emoji-fix">$1</span>');
    finalClosing.textContent = SURPRISE_CONFIG.final.closing;
    btnReplay.textContent = SURPRISE_CONFIG.final.replayButtonText;
    btnCloseSurprise.textContent = SURPRISE_CONFIG.final.closeButtonText;
    secretTitle.textContent = SURPRISE_CONFIG.secret.title;
    secretMessage.textContent = SURPRISE_CONFIG.secret.message;
    btnSecretOk.textContent = SURPRISE_CONFIG.secret.okButtonText;
    volumeSlider.value = Math.round(SURPRISE_CONFIG.audio.defaultVolume * 100);
  }

  // Create Subtle Floating CSS Stars
  function populateFloatingStars() {
    floatingDecor.innerHTML = '';
    const symbols = ['✦', '✧', '✨', '♡', '⋆'];
    const count = prefersReducedMotion ? 8 : 22;
    for (let i = 0; i < count; i++) {
      const span = document.createElement('span');
      span.className = 'float-star';
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 94 + 3}%`;
      span.style.top = `${Math.random() * 92 + 4}%`;
      span.style.fontSize = `${Math.random() * 12 + 10}px`;
      span.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
      span.style.animationDuration = `${(Math.random() * 3 + 4).toFixed(2)}s`;
      floatingDecor.appendChild(span);
    }
  }

  /* ============================================================
     2D PARTICLE, HEART & SPARKLE VFX CANVAS
     ============================================================ */
  const vfxCanvas = document.getElementById('vfx-canvas');
  const vfxCtx = vfxCanvas.getContext('2d');
  const vfxParticles = [];

  function resizeVfxCanvas() {
    vfxCanvas.width = window.innerWidth;
    vfxCanvas.height = window.innerHeight;
  }

  function spawnSparkleBurst(x, y, count = 14, includeHearts = false) {
    const colors = ['#ff6b9d', '#c8b6ff', '#ffd6e8', '#ffffff', '#f6c177'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = Math.random() * 3.4 + 1.2;
      vfxParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: Math.random() * 6 + 4,
        alpha: 1,
        decay: Math.random() * 0.018 + 0.016,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: includeHearts && i % 3 === 0 ? 'heart' : 'sparkle',
        rot: Math.random() * Math.PI
      });
    }
  }

  function drawHeart2D(ctx, x, y, size, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(s * 0.5, -s * 0.5, s * 1.4, s * 0.25, 0, s * 1.25);
    ctx.bezierCurveTo(-s * 1.4, s * 0.25, -s * 0.5, -s * 0.5, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawSparkle2D(ctx, x, y, size, color, alpha, rot) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * size, Math.sin(a) * size);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (size * 0.28), Math.sin(a + Math.PI / 4) * (size * 0.28));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function updateVfxLoop() {
    vfxCtx.clearRect(0, 0, vfxCanvas.width, vfxCanvas.height);
    for (let i = vfxParticles.length - 1; i >= 0; i--) {
      const p = vfxParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035;
      p.alpha -= p.decay;
      p.rot += 0.04;
      if (p.alpha <= 0) {
        vfxParticles.splice(i, 1);
        continue;
      }
      if (p.kind === 'heart') {
        drawHeart2D(vfxCtx, p.x, p.y, p.size, p.color, p.alpha);
      } else {
        drawSparkle2D(vfxCtx, p.x, p.y, p.size, p.color, p.alpha, p.rot);
      }
    }
    requestAnimationFrame(updateVfxLoop);
  }

  /* ============================================================
     THREE.JS 3D SCENE (Particles, 3D Envelope, 3D Butterflies & Hearts)
     ============================================================ */
  const threeCanvas = document.getElementById('three-canvas');
  let scene, camera, renderer, raycaster, pointer;
  let starField, envelopeGroup, flapPivot, heartSeal, innerLetterMesh;
  const butterflies = [];
  const floatingHearts3D = [];
  const targetTilt = { x: 0, y: 0 };

  function initThreeScene() {
    if (typeof window.THREE === 'undefined') return;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.2, 6.2);

    renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();

    // Soft Pastel Lighting
    const ambientLight = new THREE.AmbientLight(0xfff5fa, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff9ebb, 1.1, 15);
    rimLight.position.set(-3, 2, 3);
    scene.add(rimLight);

    const lavenderLight = new THREE.PointLight(0xc8b6ff, 0.9, 15);
    lavenderLight.position.set(3, -2, 3);
    scene.add(lavenderLight);

    create3DStarParticles();
    create3DEnvelope();
    create3DButterflies();
    create3DFloatingHearts();

    animateThree();
  }

  function create3DStarParticles() {
    const count = 240;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#ffd6e8'),
      new THREE.Color('#e4d4ff'),
      new THREE.Color('#ff9ebb')
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.82
    });

    starField = new THREE.Points(geo, mat);
    scene.add(starField);
  }

  function createHeartGeometry(scale = 0.25) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.25 * scale);
    shape.bezierCurveTo(0.25 * scale, 0.7 * scale, 1.0 * scale, 0.55 * scale, 1.0 * scale, 0);
    shape.bezierCurveTo(1.0 * scale, -0.55 * scale, 0.35 * scale, -0.95 * scale, 0, -1.25 * scale);
    shape.bezierCurveTo(-0.35 * scale, -0.95 * scale, -1.0 * scale, -0.55 * scale, -1.0 * scale, 0);
    shape.bezierCurveTo(-1.0 * scale, 0.55 * scale, -0.25 * scale, 0.7 * scale, 0, 0.25 * scale);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.12 * scale,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.05 * scale,
      bevelThickness: 0.05 * scale
    });
  }

  function create3DEnvelope() {
    envelopeGroup = new THREE.Group();
    envelopeGroup.visible = false;
    envelopeGroup.position.set(0, 0.25, 0);

    const pinkMat = new THREE.MeshStandardMaterial({
      color: 0xffb3d1,
      roughness: 0.35,
      metalness: 0.08
    });

    const pocketMat = new THREE.MeshStandardMaterial({
      color: 0xffc6de,
      roughness: 0.38,
      metalness: 0.05
    });

    // Back plate
    const backGeo = new THREE.BoxGeometry(2.6, 1.72, 0.06);
    const backMesh = new THREE.Mesh(backGeo, pinkMat);
    envelopeGroup.add(backMesh);

    // Front pocket
    const pocketGeo = new THREE.BoxGeometry(2.58, 1.15, 0.08);
    const pocketMesh = new THREE.Mesh(pocketGeo, pocketMat);
    pocketMesh.position.set(0, -0.27, 0.06);
    envelopeGroup.add(pocketMesh);

    // Inner letter card
    const letterGeo = new THREE.BoxGeometry(2.3, 1.45, 0.03);
    const letterMat = new THREE.MeshStandardMaterial({
      color: 0xfffafc,
      roughness: 0.45
    });
    innerLetterMesh = new THREE.Mesh(letterGeo, letterMat);
    innerLetterMesh.position.set(0, -0.04, 0.025);
    envelopeGroup.add(innerLetterMesh);

    // Top triangular flap
    const flapShape = new THREE.Shape();
    flapShape.moveTo(-1.29, 0);
    flapShape.lineTo(1.29, 0);
    flapShape.lineTo(0, -0.92);
    flapShape.closePath();

    const flapGeo = new THREE.ExtrudeGeometry(flapShape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2
    });
    const flapMat = new THREE.MeshStandardMaterial({
      color: 0xff9ec6,
      roughness: 0.32,
      metalness: 0.08
    });
    const flapMesh = new THREE.Mesh(flapGeo, flapMat);
    flapMesh.position.set(0, 0, 0.085);

    flapPivot = new THREE.Group();
    flapPivot.position.set(0, 0.85, 0.03);
    flapPivot.add(flapMesh);
    envelopeGroup.add(flapPivot);

    // 3D Heart Wax Seal
    const sealGeo = createHeartGeometry(0.32);
    const sealMat = new THREE.MeshStandardMaterial({
      color: 0xff3b7f,
      emissive: 0x590927,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.25
    });
    heartSeal = new THREE.Mesh(sealGeo, sealMat);
    heartSeal.position.set(0, -0.02, 0.16);
    envelopeGroup.add(heartSeal);

    scene.add(envelopeGroup);
  }

  function create3DButterflies() {
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.bezierCurveTo(0.22, 0.28, 0.55, 0.25, 0.45, 0.02);
    wingShape.bezierCurveTo(0.42, -0.15, 0.28, -0.32, 0, -0.14);
    wingShape.closePath();

    const wingGeo = new THREE.ShapeGeometry(wingShape);
    const colors = [0xff8fab, 0xc8b6ff, 0xffb3c6, 0xe0aaff];

    for (let i = 0; i < 7; i++) {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.22,
        side: THREE.DoubleSide,
        roughness: 0.35
      });

      const rightWing = new THREE.Mesh(wingGeo, mat);
      const leftWing = new THREE.Mesh(wingGeo, mat);
      leftWing.scale.x = -1;

      group.add(rightWing);
      group.add(leftWing);
      group.visible = false;
      group.scale.setScalar(0.55 + Math.random() * 0.25);

      scene.add(group);
      butterflies.push({
        group,
        leftWing,
        rightWing,
        phase: Math.random() * Math.PI * 2,
        speed: 0.45 + Math.random() * 0.35,
        radiusX: 1.6 + Math.random() * 1.4,
        radiusY: 0.8 + Math.random() * 0.9,
        baseY: (Math.random() - 0.5) * 1.2
      });
    }
  }

  function create3DFloatingHearts() {
    const geo = createHeartGeometry(0.16);
    for (let i = 0; i < 10; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xff6b9d : 0xc8b6ff,
        emissive: 0xff6b9d,
        emissiveIntensity: 0.25,
        roughness: 0.28
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      mesh.position.set((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 3.5, (Math.random() - 0.5) * 2 - 0.5);
      scene.add(mesh);
      floatingHearts3D.push({
        mesh,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 0.5,
        baseX: mesh.position.x
      });
    }
  }

  function animateThree() {
    requestAnimationFrame(animateThree);
    const t = performance.now() * 0.001;

    if (starField) {
      starField.rotation.y = t * 0.025 + targetTilt.x * 0.08;
      starField.rotation.x = Math.sin(t * 0.2) * 0.05 + targetTilt.y * 0.06;
    }

    if (envelopeGroup && envelopeGroup.visible) {
      if (!state.envelopeOpened) {
        envelopeGroup.position.y = 0.25 + Math.sin(t * 1.8) * 0.08;
        envelopeGroup.rotation.y += (targetTilt.x * 0.32 - envelopeGroup.rotation.y) * 0.07;
        envelopeGroup.rotation.x += (targetTilt.y * 0.2 - envelopeGroup.rotation.x) * 0.07;
        const pulse = 1 + Math.sin(t * 3.5) * 0.06;
        heartSeal.scale.setScalar(pulse);
      }
    }

    butterflies.forEach((b) => {
      if (!b.group.visible) return;
      const angle = t * b.speed + b.phase;
      const nx = Math.sin(angle) * b.radiusX;
      const ny = b.baseY + Math.sin(angle * 2.1) * b.radiusY;
      const nz = Math.cos(angle * 0.8) * 1.2 - 0.5;
      b.group.position.set(nx, ny, nz);
      b.group.rotation.y = Math.cos(angle) * 0.7;
      b.group.rotation.z = Math.sin(angle) * 0.22;
      const flap = Math.sin(t * 11 + b.phase) * 0.95;
      b.rightWing.rotation.y = flap;
      b.leftWing.rotation.y = -flap;
    });

    floatingHearts3D.forEach((h) => {
      if (!h.mesh.visible) return;
      h.mesh.position.y += 0.008 * h.speed;
      h.mesh.position.x = h.baseX + Math.sin(t * h.speed + h.phase) * 0.25;
      h.mesh.rotation.y = t * 0.9 + h.phase;
      if (h.mesh.position.y > 2.8) {
        h.mesh.position.y = -2.4;
      }
    });

    renderer.render(scene, camera);
  }

  /* ============================================================
     SCREEN TRANSITIONS & EXPERIENCES
     ============================================================ */
  function switchScreen(nextKey) {
    const prevEl = screens[state.currentScreen];
    const nextEl = screens[nextKey];
    state.currentScreen = nextKey;

    if (prevEl) {
      gsap.to(prevEl, {
        opacity: 0,
        scale: 0.96,
        duration: prefersReducedMotion ? 0.15 : 0.5,
        ease: 'power2.inOut',
        onComplete: () => prevEl.classList.remove('active')
      });
    }

    if (nextEl) {
      nextEl.classList.add('active');
      gsap.fromTo(
        nextEl,
        { opacity: 0, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: prefersReducedMotion ? 0.2 : 0.7,
          ease: 'power3.out'
        }
      );
    }

    // Toggle 3D Scene Actors per screen
    if (envelopeGroup) envelopeGroup.visible = nextKey === 'envelope';
    const isFinal = nextKey === 'final';
    butterflies.forEach((b) => (b.group.visible = isFinal));
    floatingHearts3D.forEach((h) => (h.mesh.visible = isFinal));
    lightRays.classList.toggle('active', isFinal);
  }

  function openEnvelopeSequence() {
    if (state.envelopeOpened) return;
    state.envelopeOpened = true;

    audio.play('click');
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.45, 24, true);

    const tl = gsap.timeline({
      onComplete: () => {
        switchScreen('letter');
        startLetterExperience();
      }
    });

    // Pop heart seal
    tl.to(heartSeal.scale, { x: 1.35, y: 1.35, z: 1.35, duration: 0.2, ease: 'back.out(2)' })
      .to(heartSeal.position, { z: 0.65, y: 0.45, duration: 0.35, ease: 'power2.out' })
      .to(heartSeal.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.2 }, '-=0.15')
      .call(() => audio.play('flap'))
      // Open envelope flap
      .to(flapPivot.rotation, { x: -Math.PI * 0.88, duration: 0.65, ease: 'power2.inOut' })
      .call(() => {
        audio.play('paper');
        audio.play('sparkle');
        spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.38, 22, true);
      })
      // Slide letter up
      .to(innerLetterMesh.position, { y: 1.15, z: 0.2, duration: 0.75, ease: 'power3.out' })
      .to(envelopeGroup.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.4 }, '-=0.4');
  }

  function startLetterExperience() {
    clearTimeout(state.typingTimer);
    letterTextEl.textContent = '';
    btnToFinal.classList.add('hidden');
    btnSkipTyping.classList.remove('hidden');

    if (!prefersReducedMotion) {
      gsap.fromTo(
        letterPaper,
        { rotateX: -28, y: 36, opacity: 0 },
        { rotateX: 0, y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
      );
    }

    const fullText = SURPRISE_CONFIG.letter.message;
    let index = 0;
    state.isTyping = true;

    function typeNext() {
      if (!state.isTyping) return;
      if (index < fullText.length) {
        const ch = fullText.charAt(index);
        letterTextEl.textContent += ch;
        index++;
        if (ch !== ' ' && ch !== '\n') {
          audio.play('type');
        }
        letterPaper.scrollTop = letterPaper.scrollHeight;
        const pause = ch === '\n' ? 180 : ch === '.' || ch === '!' ? 130 : SURPRISE_CONFIG.letter.typingSpeedMs;
        state.typingTimer = setTimeout(typeNext, pause);
      } else {
        finishTyping();
      }
    }

    state.typingTimer = setTimeout(typeNext, 420);
  }

  function finishTyping() {
    state.isTyping = false;
    clearTimeout(state.typingTimer);
    letterTextEl.textContent = SURPRISE_CONFIG.letter.message;
    btnSkipTyping.classList.add('hidden');
    btnToFinal.classList.remove('hidden');
    audio.play('sparkle');
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.68, 18, true);
  }

  function triggerFinalSurprise() {
    audio.play('whoosh');
    setTimeout(() => audio.play('chime'), 220);
    setTimeout(() => audio.play('confetti'), 480);

    switchScreen('final');
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight * 0.45, 30, true);

    if (typeof window.confetti === 'function' && !prefersReducedMotion) {
      const colors = ['#ff6b9d', '#c8b6ff', '#ffd6e8', '#ffffff', '#f6c177'];
      window.confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors
      });

      clearInterval(state.confettiTimer);
      let bursts = 0;
      state.confettiTimer = setInterval(() => {
        bursts++;
        window.confetti({
          particleCount: 28,
          angle: bursts % 2 === 0 ? 60 : 120,
          spread: 55,
          origin: { x: bursts % 2 === 0 ? 0.1 : 0.9, y: 0.65 },
          colors
        });
        if (bursts >= 4) clearInterval(state.confettiTimer);
      }, 650);
    }
  }

  function resetExperience() {
    audio.play('pop');
    clearTimeout(state.typingTimer);
    clearInterval(state.confettiTimer);
    state.isTyping = false;
    state.envelopeOpened = false;

    if (envelopeGroup) {
      gsap.killTweensOf([envelopeGroup.scale, flapPivot.rotation, innerLetterMesh.position, heartSeal.scale, heartSeal.position]);
      envelopeGroup.scale.set(1, 1, 1);
      flapPivot.rotation.set(0, 0, 0);
      innerLetterMesh.position.set(0, -0.04, 0.025);
      heartSeal.position.set(0, -0.02, 0.16);
      heartSeal.scale.set(1, 1, 1);
    }

    closeSecretModal();
    switchScreen('welcome');
  }

  /* ============================================================
     EVENT LISTENERS
     ============================================================ */
  btnStart.addEventListener('click', (e) => {
    audio.unlock();
    audio.play('intro');
    audio.play('pop');
    spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 20, true);
    switchScreen('envelope');
  });

  envelopePrompt.addEventListener('click', () => {
    audio.unlock();
    openEnvelopeSequence();
  });

  threeCanvas.addEventListener('click', (e) => {
    audio.unlock();
    spawnSparkleBurst(e.clientX, e.clientY, 10, false);

    if (state.currentScreen === 'envelope' && !state.envelopeOpened && raycaster && envelopeGroup) {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(envelopeGroup, true);
      if (hits.length > 0) {
        openEnvelopeSequence();
      }
    }
  });

  btnSkipTyping.addEventListener('click', () => {
    audio.play('pop');
    finishTyping();
  });

  btnToFinal.addEventListener('click', (e) => {
    audio.play('pop');
    spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18, true);
    triggerFinalSurprise();
  });


  function openSecretModal() {
    audio.play('pop');
    audio.play('sparkle');
    spawnSparkleBurst(window.innerWidth / 2, window.innerHeight / 2, 26, true);
    if (typeof window.confetti === 'function' && !prefersReducedMotion) {
      window.confetti({
        particleCount: 40,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#ff6b9d', '#c8b6ff', '#ffd6e8', '#ffffff']
      });
    }
    secretModal.classList.add('open');
    secretModal.setAttribute('aria-hidden', 'false');
    if (!prefersReducedMotion) {
      gsap.fromTo(secretModalCard, { scale: 0.86, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' });
    }
  }

  function closeSecretModal() {
    secretModal.classList.remove('open');
    secretModal.setAttribute('aria-hidden', 'true');
  }

  btnCloseSurprise.addEventListener('click', () => {
    openSecretModal();
  });

  btnSecretOk.addEventListener('click', (e) => {
    audio.play('pop');
    spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18, true);
    closeSecretModal();
  });

  secretModal.addEventListener('click', (e) => {
    if (e.target === secretModal) {
      audio.play('click');
      closeSecretModal();
    }
  });

  btnReplay.addEventListener('click', (e) => {
    spawnSparkleBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 22, true);
    resetExperience();
  });

  // Audio Controls
  btnSfxToggle.addEventListener('click', () => {
    audio.unlock();
    const enabled = audio.toggleSfx();
    btnSfxToggle.textContent = enabled ? '🔊 SFX' : '🔇 SFX';
    btnSfxToggle.classList.toggle('muted', !enabled);
    if (enabled) audio.play('pop');
  });

  btnMusicToggle.addEventListener('click', () => {
    audio.unlock();
    const enabled = audio.toggleMusic();
    btnMusicToggle.textContent = enabled ? '🎵 Music' : '🎵 Off';
    btnMusicToggle.classList.toggle('muted', !enabled);
    audio.play('click');
  });

  volumeSlider.addEventListener('input', (e) => {
    audio.unlock();
    audio.setVolume(Number(e.target.value) / 100);
  });

  // Pointer / Touch Parallax & Cursor VFX
  window.addEventListener('pointermove', (e) => {
    targetTilt.x = (e.clientX / window.innerWidth - 0.5) * 2;
    targetTilt.y = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('resize', () => {
    resizeVfxCanvas();
    if (camera && renderer) {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
  });

  // Boot
  applyConfig();
  populateFloatingStars();
  resizeVfxCanvas();
  updateVfxLoop();
  initThreeScene();
})();
