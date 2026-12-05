document.addEventListener("DOMContentLoaded", () => {
  const portada = document.getElementById("portada");
  const invitacion = document.getElementById("invitacion");
  const openInviteBtn = document.getElementById("openInviteBtn");

  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const countdownEl = document.getElementById("countdown");
  const countdownMessageEl = document.getElementById("countdownMessage");

  const addCalendarBtn = document.getElementById("addCalendarBtn");
  const replayConfettiBtn = document.getElementById("replayConfettiBtn");

  const rsvpForm = document.getElementById("rsvpForm");
  const guestNameInput = document.getElementById("guestName");
  const countPills = document.querySelectorAll(".count-pill");
  const rsvpSuccess = document.getElementById("rsvpSuccess");
  const rsvpThanksText = document.getElementById("rsvpThanksText");
  const rsvpWhatsappLink = document.getElementById("rsvpWhatsappLink");
  const rsvpResetBtn = document.getElementById("rsvpResetBtn");

  const WHATSAPP_NUMBER = "59171033933";

  let isPlaying = false;
  let selectedCount = "2";

  // ==================== CONFETI (ROJO, AZUL, AMARILLO) ====================
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function launchConfetti(count = 120) {
    const colors = ["#e11d2e", "#1554d1", "#ffd43b", "#ffffff"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * 140,
        w: 8 + Math.random() * 7,
        h: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 5,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        opacity: 1
      });
    }
    if (!animationFrameId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.y < canvas.height + 30 && p.opacity > 0.05);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > canvas.height * 0.8) {
        p.opacity -= 0.02;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(p.opacity, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (particles.length > 0) {
      animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animationFrameId = null;
    }
  }

  // ==================== MÚSICA ====================
  function updateMusicUI(playing) {
    isPlaying = playing;
    musicToggle.classList.toggle("paused", !playing);
    musicLabel.textContent = playing ? "Pausar" : "Música";
  }

  async function playMusic() {
    try {
      bgMusic.volume = 0.78;
      await bgMusic.play();
      updateMusicUI(true);
    } catch {
      updateMusicUI(false);
    }
  }

  musicToggle.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      updateMusicUI(false);
    } else {
      playMusic();
    }
  });

  // ==================== PORTADA ====================
  openInviteBtn.addEventListener("click", () => {
    portada.classList.add("closing");
    invitacion.classList.remove("hidden");
    invitacion.setAttribute("aria-hidden", "false");

    playMusic();
    launchConfetti(140);

    setTimeout(() => {
      portada.classList.add("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 450);
  });

  replayConfettiBtn.addEventListener("click", () => launchConfetti(110));

  // ==================== CUENTA REGRESIVA ====================
  const now = new Date();
  const eventYear = now.getFullYear();
  const eventDate = new Date(eventYear, 11, 5, 20, 0, 0); // 5 de diciembre, 8:00 p.m.

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function updateCountdown() {
    const current = new Date();
    const diff = eventDate - current;

    if (diff <= 0) {
      countdownEl.classList.add("hidden");
      countdownMessageEl.hidden = false;
      countdownMessageEl.textContent =
        "🎓 ¡El gran día llegó! Hoy celebramos la graduación de Nehemías a las 8:00 p.m. 🎉";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minutesEl.textContent = pad(minutes);
    secondsEl.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ==================== GUARDAR EN CALENDARIO (.ICS) ====================
  addCalendarBtn.addEventListener("click", () => {
    const y = eventDate.getFullYear();
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Invitacion Graduacion Nehemias//ES",
      "BEGIN:VEVENT",
      `DTSTART:${y}1205T200000`,
      `DTEND:${y}1205T230000`,
      "SUMMARY:Graduación de Kínder - Nehemías Mamani Mendoza",
      "DESCRIPTION:¡Celebramos la graduación de kínder de Nehemías Mamani Mendoza! Ubicación: https://maps.app.goo.gl/sXZGh1HJCrZwvrRh7",
      "LOCATION:Domicilio Particular, Barrio Mangal",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Graduacion-Nehemias.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // ==================== SELECTOR DE PERSONAS Y CONFIRMACIÓN ====================
  countPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      countPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      selectedCount = pill.dataset.count;
    });
  });

  const RSVP_STORAGE_KEY = "nehemias_rsvp_v2";

  function buildWhatsappUrl(name, count) {
    const label = count === "1" ? "persona" : "personas";
    const text =
      `¡Hola! Confirmo mi asistencia a la graduación de kínder de Nehemías Mamani Mendoza 🎓🎉\n` +
      `👤 Nombre: ${name}\n` +
      `👥 Cantidad: ${count} ${label}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function showRsvpSaved(name, count) {
    rsvpForm.classList.add("hidden");
    rsvpSuccess.hidden = false;
    rsvpWhatsappLink.href = buildWhatsappUrl(name, count);
    rsvpThanksText.textContent = `¡Genial, ${name}! Confirmaste asistencia (${count} ${
      count === "1" ? "persona" : "personas"
    }). Toca el botón rojo si no se abrió WhatsApp automáticamente:`;
  }

  const savedRsvp = localStorage.getItem(RSVP_STORAGE_KEY);
  if (savedRsvp) {
    try {
      const parsed = JSON.parse(savedRsvp);
      if (parsed.name && parsed.count) {
        showRsvpSaved(parsed.name, parsed.count);
      }
    } catch {
      localStorage.removeItem(RSVP_STORAGE_KEY);
    }
  }

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = guestNameInput.value.trim();
    if (!name) return;

    localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify({ name, count: selectedCount }));
    showRsvpSaved(name, selectedCount);
    launchConfetti(100);

    const waUrl = buildWhatsappUrl(name, selectedCount);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  rsvpResetBtn.addEventListener("click", () => {
    localStorage.removeItem(RSVP_STORAGE_KEY);
    rsvpSuccess.hidden = true;
    rsvpForm.classList.remove("hidden");
    guestNameInput.focus();
  });
});
