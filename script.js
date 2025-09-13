// =====================
// Animaciones flotantes al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('mostrar');
    } else {
      entry.target.classList.remove('mostrar');
    }
  });
}, { threshold: 0.2 });

// Seleccionamos todos los textos e iconos animados
const animados = document.querySelectorAll('.texto-animado, .icono-animado');
animados.forEach(el => observer.observe(el));

// =====================
// Fecha del evento - Countdown
const eventDate = new Date("October 16, 2025 18:00:00").getTime();
const countdownEl = document.getElementById("countdown");

const updateCountdown = () => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if(distance < 0){
    countdownEl.innerHTML = "¡La celebración ha comenzado!";
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `
    <div>${days}<span>Días</span></div>
    <div>${hours}<span>Horas</span></div>
    <div>${minutes}<span>Min</span></div>
    <div>${seconds}<span>Seg</span></div>
  `;
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// =====================
// Control de música
const audio = document.getElementById('audio');
const btnMusica = document.getElementById('btnMusica');

// Función para reproducir/pausar
btnMusica.addEventListener('click', () => {
  if(audio.paused){
    audio.play();
    btnMusica.textContent = '⏸';
  } else {
    audio.pause();
    btnMusica.textContent = '▶';
  }
});

// =====================
// Opcional: reproducir automáticamente al abrir la página
// (Algunos navegadores requieren interacción del usuario para audio)
window.addEventListener('load', () => {
  // Se deja pausado hasta que el usuario pulse el botón
});