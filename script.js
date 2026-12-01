document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. NAVEGACIÓN ENTRE LAS 7 VISTAS (Desktop, Tablet y Mobile)
     ======================================================================== */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const navItems = Array.from(document.querySelectorAll('.nav-item, .nav-cta'));
  const mobilePills = Array.from(document.querySelectorAll('.mobile-pill[data-go-slide]'));
  const dockDots = Array.from(document.querySelectorAll('.dock-dot'));
  const btnPrev = document.getElementById('btn-prev-slide');
  const btnNext = document.getElementById('btn-next-slide');
  const dockCounter = document.getElementById('dock-counter');
  const viewport = document.getElementById('slides-viewport');

  const slideNames = [
    'Inicio',
    'Funcionamiento',
    'Simulador',
    'Demostración',
    'Ficha técnica',
    'Recursos',
    'Contacto'
  ];

  const slideHashes = [
    'inicio',
    'funcionamiento',
    'simulador',
    'demostracion',
    'ficha-tecnica',
    'recursos',
    'contacto'
  ];

  let currentSlide = 0;

  function goToSlide(index, updateHash = true) {
    if (index < 0 || index >= slides.length) return;
    currentSlide = index;

    slides.forEach((sec, idx) => {
      const active = idx === currentSlide;
      sec.hidden = !active;
      sec.classList.toggle('is-active', active);
    });

    navItems.forEach((btn) => {
      const target = Number(btn.dataset.goSlide);
      const isMatch = target === currentSlide;
      btn.classList.toggle('is-active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    mobilePills.forEach((btn) => {
      const target = Number(btn.dataset.goSlide);
      btn.classList.toggle('is-active', target === currentSlide);
    });

    dockDots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentSlide);
    });

    if (dockCounter) {
      dockCounter.textContent = `${currentSlide + 1} / ${slides.length} · ${slideNames[currentSlide]}`;
    }

    if (btnPrev) {
      btnPrev.disabled = currentSlide === 0;
    }

    if (btnNext) {
      if (currentSlide === slides.length - 1) {
        btnNext.textContent = 'Volver al Inicio ↺';
      } else {
        btnNext.textContent = `Siguiente: ${slideNames[currentSlide + 1]} →`;
      }
    }

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${slideHashes[currentSlide]}`);
    }

    if (viewport) {
      viewport.scrollTop = 0;
    }
  }

  document.querySelectorAll('[data-go-slide]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = Number(el.dataset.goSlide);
      goToSlide(target);
      closeMobileMenu();
    });
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (currentSlide === slides.length - 1) {
        goToSlide(0);
      } else {
        goToSlide(currentSlide + 1);
      }
    });
  }

  /* ========================================================================
     2. MENÚ MÓVIL ACCESIBLE (Trampa de foco y tecla Escape - HU-047)
     ======================================================================== */
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const mobileOpenBtn = document.getElementById('mobile-menu-open');
  const mobileCloseBtn = document.getElementById('mobile-menu-close');

  function openMobileMenu() {
    if (!mobileOverlay) return;
    mobileOverlay.hidden = false;
    if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'true');
    const firstFocusable = mobileOverlay.querySelector('button');
    if (firstFocusable) firstFocusable.focus();
  }

  function closeMobileMenu(restoreFocus = false) {
    if (!mobileOverlay || mobileOverlay.hidden) return;
    mobileOverlay.hidden = true;
    if (mobileOpenBtn) {
      mobileOpenBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) mobileOpenBtn.focus();
    }
  }

  if (mobileOpenBtn && mobileOverlay) {
    mobileOpenBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', () => closeMobileMenu(true));
  }

  document.addEventListener('keydown', (e) => {
    if (mobileOverlay && !mobileOverlay.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMobileMenu(true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = Array.from(mobileOverlay.querySelectorAll('button'));
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.getAttribute('role') === 'slider') return;
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  /* ========================================================================
     3. SIMULADOR INTERACTIVO DE PROXIMIDAD (HU-001..HU-022)
     ======================================================================== */
  const slider = document.getElementById('distance-slider');
  const distOutput = document.getElementById('distance-output');
  const coreDist = document.getElementById('core-distance');
  const ringsBox = document.getElementById('concentric-rings');
  const simTitle = document.getElementById('sim-title');
  const simSubtitle = document.getElementById('sim-subtitle');
  const barsIndicator = document.getElementById('bars-indicator');
  const patternText = document.getElementById('pattern-text');
  const statusLed = document.getElementById('status-led');
  const statusBadge = document.getElementById('status-badge');
  const batteryLabel = document.getElementById('battery-label');
  const btnToggleBattery = document.getElementById('btn-toggle-battery');
  const audioSelect = document.getElementById('audio-select');
  const presetChips = document.querySelectorAll('.preset-chip');
  const segBtns = document.querySelectorAll('.seg-btn');
  const zoneTestBtns = document.querySelectorAll('[data-zone-test]');
  const btnPulse = document.getElementById('btn-test-pulse');
  const btnToggleSim = document.getElementById('btn-toggle-sim');

  const previewIntensity = document.getElementById('preview-intensity');
  const previewAudio = document.getElementById('preview-audio');

  let intensity = 'Media';
  let paused = false;
  let lowBattery = false;
  let audioCtx = null;

  function formatComma(num) {
    return `${num.toFixed(1).replace('.', ',')} m`;
  }

  function playOptionalTone(zone) {
    if (!audioSelect || paused) return;
    const mode = audioSelect.value;
    if (mode === 'none') return;
    if (mode === 'critical' && zone !== 'muy-cercano') return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = zone === 'muy-cercano' ? 660 : zone === 'cercano' ? 520 : 420;
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.17);
    } catch (_) {
      // Silencioso si el navegador restringe Web Audio
    }
  }

  function vibratePattern(zone) {
    if (paused) return;
    if (ringsBox) {
      ringsBox.classList.add('is-pulsing');
      setTimeout(() => ringsBox.classList.remove('is-pulsing'), 230);
    }

    if ('vibrate' in navigator) {
      const k = intensity === 'Suave' ? 0.7 : intensity === 'Alta' ? 1.4 : 1;
      if (zone === 'battery-low') {
        navigator.vibrate([320, 120, 320, 120, 320]);
      } else if (zone === 'muy-cercano') {
        navigator.vibrate([Math.round(240 * k), 60, Math.round(240 * k)]);
      } else if (zone === 'cercano') {
        navigator.vibrate([Math.round(140 * k), 90, Math.round(140 * k)]);
      } else if (zone === 'lejano') {
        navigator.vibrate(Math.round(90 * k));
      }
    }

    if (zone !== 'battery-low') {
      playOptionalTone(zone);
    }
  }

  function renderSimulator() {
    if (!slider) return;
    const val = parseFloat(slider.value);
    const label = formatComma(val);
    distOutput.textContent = label;
    coreDist.textContent = label;

    presetChips.forEach((chip) => {
      chip.classList.toggle('is-selected', Math.abs(parseFloat(chip.dataset.preset) - val) < 0.05);
    });

    const bars = barsIndicator.querySelectorAll('i');
    bars.forEach((b) => b.classList.remove('is-lit'));
    barsIndicator.classList.remove('is-red');
    ringsBox.classList.remove('state-muy-cercano', 'state-fuera');

    if (paused) {
      statusBadge.textContent = 'ASISTENCIA DETENIDA / EN PAUSA';
      simTitle.textContent = 'Simulación en pausa';
      simSubtitle.textContent = 'No se emiten alertas hápticas. Pulsa "Reanudar alertas" para continuar.';
      patternText.textContent = 'Actuador táctil en espera';
      slider.setAttribute('aria-valuetext', `${label} — Simulación en pausa`);
      return;
    }

    statusBadge.textContent = 'ASISTENCIA ACTIVA · CONO 35°';
    const batNote = lowBattery ? ' · Aviso batería baja (< 15 %)' : '';

    if (val > 2.0) {
      statusLed.className = 'dot-teal';
      ringsBox.classList.add('state-fuera');
      simTitle.textContent = 'Fuera de rango';
      simSubtitle.textContent = `Sin alerta activa · ${label} · Usa siempre tu bastón blanco${batNote}.`;
      patternText.textContent = 'Sin patrón táctil activo (> 2,0 m)';
      slider.setAttribute('aria-valuetext', `${label} — Fuera de rango`);
    } else if (val >= 1.0) {
      statusLed.className = 'dot-teal';
      bars[0].classList.add('is-lit');
      simTitle.textContent = 'Obstáculo lejano';
      simSubtitle.textContent = `Obstáculo lejano · patrón suave · ${label} · Intensidad ${intensity}${batNote}.`;
      patternText.textContent = '1 barra · Patrón suave y espaciado (1,0 – 2,0 m)';
      slider.setAttribute('aria-valuetext', `${label} — Obstáculo lejano`);
    } else if (val >= 0.5) {
      statusLed.className = 'dot-teal';
      bars[0].classList.add('is-lit');
      bars[1].classList.add('is-lit');
      simTitle.textContent = 'Obstáculo cercano';
      simSubtitle.textContent = `Obstáculo cercano · patrón medio · ${label} · Intensidad ${intensity}${batNote}.`;
      patternText.textContent = '2 barras · Patrón rítmico medio (0,5 – 1,0 m)';
      slider.setAttribute('aria-valuetext', `${label} — Obstáculo cercano`);
    } else {
      statusLed.className = 'dot-red';
      bars[0].classList.add('is-lit');
      bars[1].classList.add('is-lit');
      bars[2].classList.add('is-lit');
      barsIndicator.classList.add('is-red');
      ringsBox.classList.add('state-muy-cercano');
      simTitle.textContent = 'Obstáculo muy cercano';
      simSubtitle.textContent = `Obstáculo muy cercano · alerta crítica · ${label} · Intensidad ${intensity}${batNote}.`;
      patternText.textContent = '3 barras · Patrón intenso y continuo (< 0,5 m)';
      slider.setAttribute('aria-valuetext', `${label} — Obstáculo muy cercano`);
    }
  }

  function triggerByDistance(v) {
    if (v < 0.5) vibratePattern('muy-cercano');
    else if (v < 1.0) vibratePattern('cercano');
    else if (v <= 2.0) vibratePattern('lejano');
  }

  if (slider) {
    slider.addEventListener('input', renderSimulator);
    slider.addEventListener('change', () => triggerByDistance(parseFloat(slider.value)));
  }

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      slider.value = chip.dataset.preset;
      renderSimulator();
      triggerByDistance(parseFloat(slider.value));
    });
  });

  zoneTestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dist = parseFloat(btn.dataset.zoneTest);
      slider.value = String(dist);
      if (paused) {
        paused = false;
        btnToggleSim.setAttribute('aria-pressed', 'false');
        btnToggleSim.textContent = 'Pausar alertas';
      }
      renderSimulator();
      triggerByDistance(dist);
    });
  });

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-checked', 'true');
      intensity = btn.dataset.intensity;
      if (previewIntensity) previewIntensity.textContent = intensity;
      renderSimulator();
      vibratePattern('cercano');
    });
  });

  if (audioSelect) {
    audioSelect.addEventListener('change', () => {
      if (previewAudio) {
        const labels = {
          none: 'Desactivado',
          critical: 'Solo críticos',
          all: 'Activado'
        };
        previewAudio.textContent = labels[audioSelect.value] || 'Solo críticos';
      }
      renderSimulator();
    });
  }

  if (btnToggleBattery) {
    btnToggleBattery.addEventListener('click', () => {
      lowBattery = !lowBattery;
      btnToggleBattery.setAttribute('aria-pressed', String(lowBattery));
      btnToggleBattery.classList.toggle('is-low', lowBattery);
      if (lowBattery) {
        btnToggleBattery.textContent = 'Batería: 14 % (¡Alerta < 15 %!)';
        batteryLabel.textContent = 'Batería: 14 % (3 pulsos largos)';
        batteryLabel.classList.add('is-low');
        vibratePattern('battery-low');
      } else {
        btnToggleBattery.textContent = 'Batería: 82 % (Normal)';
        batteryLabel.textContent = 'Batería: 82 % (~7 h)';
        batteryLabel.classList.remove('is-low');
      }
      renderSimulator();
    });
  }

  if (btnPulse) {
    btnPulse.addEventListener('click', () => {
      triggerByDistance(parseFloat(slider.value));
    });
  }

  if (btnToggleSim) {
    btnToggleSim.addEventListener('click', () => {
      paused = !paused;
      btnToggleSim.setAttribute('aria-pressed', String(paused));
      btnToggleSim.textContent = paused ? 'Reanudar alertas' : 'Pausar alertas';
      renderSimulator();
    });
  }

  /* ========================================================================
     4. PULSACIÓN SOSTENIDA DE 1,5 s Y GUARDADO EN LOCALSTORAGE (HU-014 / HU-022)
     ======================================================================== */
  const btnHold = document.getElementById('btn-hold-stop');
  const holdFill = document.getElementById('hold-fill');
  const holdText = document.getElementById('hold-text');
  let holdFrame = null;
  let holdStartedAt = 0;

  function beginHold() {
    if (holdFrame) cancelAnimationFrame(holdFrame);
    holdStartedAt = Date.now();
    holdFrame = requestAnimationFrame(tickHold);
  }

  function tickHold() {
    const pct = Math.min(((Date.now() - holdStartedAt) / 1500) * 100, 100);
    holdFill.style.width = `${pct}%`;
    if (pct >= 100) {
      paused = true;
      btnToggleSim.setAttribute('aria-pressed', 'true');
      btnToggleSim.textContent = 'Reanudar alertas';
      holdText.textContent = 'Recorrido finalizado · Configuración guardada';
      renderSimulator();
      statusBadge.textContent = 'SESIÓN FINALIZADA · HU-022';
      simTitle.textContent = 'Recorrido finalizado';
      simSubtitle.textContent = `El dispositivo dejó de emitir alertas. Intensidad "${intensity}" guardada localmente.`;

      try {
        localStorage.setItem('haptigo_last_session', JSON.stringify({
          intensity,
          audio: audioSelect ? audioSelect.value : 'critical',
          finishedAt: new Date().toISOString()
        }));
      } catch (_) {
        // Ignorar si localStorage no está disponible
      }

      if ('vibrate' in navigator) navigator.vibrate(180);
      setTimeout(() => {
        holdFill.style.width = '0%';
        holdText.textContent = 'Mantener 1,5 s para finalizar asistencia';
      }, 2600);
    } else {
      holdFrame = requestAnimationFrame(tickHold);
    }
  }

  function endHold() {
    if (holdFrame) cancelAnimationFrame(holdFrame);
    if (holdFill.style.width !== '100%') holdFill.style.width = '0%';
  }

  if (btnHold) {
    btnHold.addEventListener('mousedown', beginHold);
    btnHold.addEventListener('touchstart', beginHold, { passive: true });
    btnHold.addEventListener('mouseup', endHold);
    btnHold.addEventListener('mouseleave', endHold);
    btnHold.addEventListener('touchend', endHold);
    btnHold.addEventListener('touchcancel', endHold);
    btnHold.addEventListener('keydown', (e) => {
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
        e.preventDefault();
        beginHold();
      }
    });
    btnHold.addEventListener('keyup', (e) => {
      if (e.key === ' ' || e.key === 'Enter') endHold();
    });
    btnHold.addEventListener('blur', endHold);
  }

  /* ========================================================================
     5. MÓDULO ESPECIALISTAS O&M: PRUEBA DE SEÑAL ALEATORIA (HU-033 / HU-038)
     ======================================================================== */
  const btnOmRandom = document.getElementById('btn-om-random');
  const omFeedback = document.getElementById('om-quiz-feedback');
  if (btnOmRandom && omFeedback) {
    const omSignals = [
      { label: 'Zona Lejana (1,5 m · pulso suave)', pattern: [90] },
      { label: 'Zona Cercana (0,8 m · doble pulso medio)', pattern: [140, 90, 140] },
      { label: 'Zona Muy cercana (< 0,5 m · alerta crítica)', pattern: [240, 60, 240] }
    ];
    btnOmRandom.addEventListener('click', () => {
      const pick = omSignals[Math.floor(Math.random() * omSignals.length)];
      omFeedback.textContent = `Señal emitida: ${pick.label}`;
      if ('vibrate' in navigator) navigator.vibrate(pick.pattern);
    });
  }

  /* ========================================================================
     6. STORYBOARD DEMOSTRACIÓN ACCESIBLE (5 Escenas - HU-042)
     ======================================================================== */
  const scenes = [
    {
      tag: 'HAPTIGO · VISIÓN GENERAL',
      title: 'Asistencia háptica de proximidad',
      cc: '[Subtítulos CC]: "HaptiGo propone comunicar la proximidad frontal mediante patrones hápticos sin bloquear tu audición ambiental."',
      ad: '[Descripción sonora AD]: Peatón desplazándose con bastón blanco en vía urbana; el dispositivo pectoral Haptic One proyecta un cono frontal de 35 grados hasta 2 metros.'
    },
    {
      tag: 'ZONA LEJANA · 1,0 M – 2,0 M',
      title: '1,5 m · Patrón suave',
      cc: '[Subtítulos CC]: "A una distancia ficticia de un metro y medio, la pantalla indica zona lejana y emite un pulso lento y espaciado."',
      ad: '[Descripción sonora AD]: El indicador central muestra 1,5 metros con una barra activa; el peatón recibe una advertencia temprana.'
    },
    {
      tag: 'ZONA CERCANA · 0,5 M – 1,0 M',
      title: '0,8 m · Patrón medio',
      cc: '[Subtítulos CC]: "El estado cambia a cercano. El ritmo conceptual aumenta para permitir una maniobra preventiva sin detener la marcha."',
      ad: '[Descripción sonora AD]: El anillo concéntrico ilumina dos barras de intensidad media mientras el usuario rodea un obstáculo elevado.'
    },
    {
      tag: 'ZONA MUY CERCANA · < 0,5 M',
      title: '0,3 m · Patrón intenso',
      cc: '[Subtítulos CC]: "La pantalla indica muy cercano con alerta crítica continua: detente y revisa el entorno con el bastón blanco."',
      ad: '[Descripción sonora AD]: Los tres anillos cambian a rojo de alto contraste y se encienden las tres barras de señal máxima.'
    },
    {
      tag: 'SEGURIDAD PREVENTIVA · HU-040',
      title: 'Complementa, no sustituye',
      cc: '[Subtítulos CC]: "Explora en reposo. HaptiGo complementa el bastón blanco para obstáculos a altura del torso y cabeza."',
      ad: '[Descripción sonora AD]: Vista final del ecosistema HaptiGo junto al bastón blanco y la aplicación móvil de alto contraste.'
    }
  ];

  let sceneIdx = 0;
  let sbTimer = null;
  let sbPlaying = false;

  const sbBadge = document.getElementById('sb-step-badge');
  const sbTag = document.getElementById('sb-visual-tag');
  const sbTitle = document.getElementById('sb-scene-title');
  const sbCaption = document.getElementById('sb-scene-caption');
  const sbAd = document.getElementById('sb-scene-ad');
  const sbDots = document.querySelectorAll('.sb-dot');
  const btnSbPlay = document.getElementById('btn-sb-play');
  const btnSbPrev = document.getElementById('btn-sb-prev');
  const btnSbNext = document.getElementById('btn-sb-next');
  const btnSbCc = document.getElementById('btn-sb-cc');
  const btnSbAd = document.getElementById('btn-sb-ad');

  function renderScene(i) {
    sceneIdx = (i + scenes.length) % scenes.length;
    const s = scenes[sceneIdx];
    sbBadge.textContent = `STORYBOARD CONCEPTUAL · ESCENA ${sceneIdx + 1} DE ${scenes.length}`;
    sbTag.textContent = s.tag;
    sbTitle.textContent = s.title;
    sbCaption.textContent = s.cc;
    sbAd.textContent = s.ad;
    sbDots.forEach((d, idx) => d.classList.toggle('is-active', idx === sceneIdx));
  }

  sbDots.forEach((d) => {
    d.addEventListener('click', () => renderScene(Number(d.dataset.scene)));
  });

  if (btnSbPrev) {
    btnSbPrev.addEventListener('click', () => renderScene(sceneIdx - 1));
  }

  if (btnSbNext) {
    btnSbNext.addEventListener('click', () => renderScene(sceneIdx + 1));
  }

  if (btnSbPlay) {
    btnSbPlay.addEventListener('click', () => {
      sbPlaying = !sbPlaying;
      btnSbPlay.setAttribute('aria-pressed', String(sbPlaying));
      btnSbPlay.textContent = sbPlaying ? 'Pausar secuencia' : 'Reproducir secuencia';
      if (sbPlaying) {
        sbTimer = setInterval(() => renderScene(sceneIdx + 1), 3800);
      } else {
        clearInterval(sbTimer);
      }
    });
  }

  if (btnSbCc) {
    btnSbCc.addEventListener('click', () => {
      const on = btnSbCc.getAttribute('aria-pressed') === 'true';
      btnSbCc.setAttribute('aria-pressed', String(!on));
      btnSbCc.classList.toggle('is-on', !on);
      sbCaption.hidden = on;
    });
  }

  if (btnSbAd) {
    btnSbAd.addEventListener('click', () => {
      const on = btnSbAd.getAttribute('aria-pressed') === 'true';
      btnSbAd.setAttribute('aria-pressed', String(!on));
      btnSbAd.classList.toggle('is-on', !on);
      sbAd.hidden = on;
    });
  }

  /* ========================================================================
     7. RECURSOS: VISTA PREVIA MANUAL, ACORDEÓN FAQ Y FORMULARIO (HU-043..046)
     ======================================================================== */
  const btnPreviewManual = document.getElementById('btn-preview-manual');
  const manualPreviewBox = document.getElementById('manual-preview-box');
  if (btnPreviewManual && manualPreviewBox) {
    btnPreviewManual.addEventListener('click', () => {
      const expanded = btnPreviewManual.getAttribute('aria-expanded') === 'true';
      btnPreviewManual.setAttribute('aria-expanded', String(!expanded));
      manualPreviewBox.hidden = expanded;
    });
  }

  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const sign = btn.querySelector('.faq-plus');
      btn.setAttribute('aria-expanded', String(!open));
      if (panel) panel.hidden = open;
      if (sign) sign.textContent = open ? '+' : '−';
    });
  });

  const contactForm = document.getElementById('contact-form');
  const formAlert = document.getElementById('form-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inp-name');
      const email = document.getElementById('inp-email');
      const msg = document.getElementById('inp-msg');

      formAlert.hidden = true;
      formAlert.className = 'form-alert';
      [name, email, msg].forEach((el) => el.removeAttribute('aria-invalid'));

      if (!name.value.trim()) {
        formAlert.textContent = 'Error: El nombre completo es obligatorio.';
        formAlert.classList.add('is-err');
        formAlert.hidden = false;
        name.setAttribute('aria-invalid', 'true');
        name.focus();
        return;
      }

      if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        formAlert.textContent = 'Error: El correo electrónico es obligatorio y debe tener formato válido.';
        formAlert.classList.add('is-err');
        formAlert.hidden = false;
        email.setAttribute('aria-invalid', 'true');
        email.focus();
        return;
      }

      if (!msg.value.trim()) {
        formAlert.textContent = 'Error: Escribe tu mensaje o consulta antes de enviar.';
        formAlert.classList.add('is-err');
        formAlert.hidden = false;
        msg.setAttribute('aria-invalid', 'true');
        msg.focus();
        return;
      }

      formAlert.textContent = 'Solicitud recibida. Nos contactaremos en menos de 48 horas (soporte: 970366474 / 1924yazidmathias23092007@gmail.com).';
      formAlert.classList.add('is-ok');
      formAlert.hidden = false;
      contactForm.reset();
    });
  }

  // Inicializar simulador y vista inicial (soporta hash en URL)
  renderSimulator();
  const initialHash = window.location.hash.replace('#', '');
  const hashIndex = slideHashes.indexOf(initialHash);
  goToSlide(hashIndex >= 0 ? hashIndex : 0, false);
});
