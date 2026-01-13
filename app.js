/* ===============================
   FUNCIÓN DE TEXTO A VOZ
================================ */

function speakText(text, lang = 'es-ES') {
  if (!('speechSynthesis' in window)) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.9;
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
}

/* ===============================
   ELEMENTOS PRINCIPALES
================================ */

const viewer = document.getElementById('viewer');
const panel = document.getElementById('panel');

/* ===============================
   CARGA DE TÉCNICAS
================================ */

fetch('tecnicas.json')
  .then(response => response.json())
  .then(tecnicas => {
    const grid = document.getElementById('grid');
    if (!grid) return;

    tecnicas.forEach(t => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <h3>${t.nombre}</h3>
        <p>${t.tipo}</p>
      `;

      card.addEventListener('click', () => {
        /* Reemplaza esta sección dentro de tu fetch */

panel.innerHTML = `
  <h2>${t.nombre}</h2>

  ${t.nombre_es ? `
  <div class="subtitle-row">
    <div class="subtitulo">${t.nombre_es}</div>
    <button class="speak-btn speak-es" title="Reproducir audio en español">🔊</button>
  </div>
  ` : ''}

  ${t.hangul ? `
  <div class="hangul-row">
    <div class="hangul">${t.hangul}</div>
    <button class="speak-btn speak-ko" title="Reproducir audio en coreano">🔊</button>
  </div>
  ` : ''}

  ${t.descripcion ? `<p>${t.descripcion}</p>` : ''}
  ${t.filosofia ? `<p><em>${t.filosofia}</em></p>` : ''}

  <div class="close">CERRAR</div>
`;

        viewer.classList.add('active');

        /* ===============================
           VOZ + EFECTOS
        ================================ */

        const hangulEl = panel.querySelector('.hangul');
        const subtituloEl = panel.querySelector('.subtitulo');

        const btnKO = panel.querySelector('.speak-ko');
        const btnES = panel.querySelector('.speak-es');

        if (btnKO && hangulEl) {
          btnKO.addEventListener('click', () => {
            speechSynthesis.cancel();

            hangulEl.classList.add('active-hangul');
            speakText(t.hangul, 'ko-KR');

            setTimeout(() => {
              hangulEl.classList.remove('active-hangul');
            }, 1500);
          });
        }

        if (btnES && subtituloEl) {
          btnES.addEventListener('click', () => {
            speechSynthesis.cancel();

            subtituloEl.classList.add('active-subtitle');
            speakText(t.nombre_es, 'es-ES');

            setTimeout(() => {
              subtituloEl.classList.remove('active-subtitle');
            }, 1500);
          });
        }
      });

      grid.appendChild(card);
    });
  })
  .catch(err => console.error(err));

/* ===============================
   CIERRE DEL VISOR
================================ */

viewer.addEventListener('click', e => {
  if (e.target.classList.contains('close') || e.target === viewer) {
    viewer.classList.remove('active');
    speechSynthesis.cancel();
  }
});


