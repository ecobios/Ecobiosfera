/* EcoBiosfera: interacciones progresivas. La página sigue funcionando aunque falte un recurso opcional. */
(() => {
  'use strict';

  const init = () => {
    const menu = document.querySelector('#menu');
    const desktopHeader = window.matchMedia('(min-width: 1024px)');

    if (menu) {
      desktopHeader.addEventListener('change', () => {
        menu.open = false;
      });

      menu.querySelectorAll('nav a').forEach((link) => {
        link.addEventListener('click', () => {
          menu.open = false;
        });
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.open) {
          menu.open = false;
          menu.querySelector('summary')?.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (menu.open && !menu.contains(event.target)) {
          menu.open = false;
        }
      });
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const video = document.querySelector('.hero video');
    const pauseButton = document.querySelector('#pause-video');
    let userPausedVideo = false;

    const playBackground = () => {
      if (!video || reducedMotion.matches || userPausedVideo) return;

      if (!video.getAttribute('src')) {
        const source = video.dataset.src;
        if (source) video.src = source;
      }

      const playback = video.play();
      if (playback && typeof playback.then === 'function') {
        playback
          .then(() => {
            if (pauseButton) {
              pauseButton.hidden = false;
              pauseButton.textContent = 'Pausar fondo';
            }
          })
          .catch(() => {
            // La reproducción automática puede estar bloqueada por el navegador.
          });
      }
    };

    if (video) {
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            playBackground();
          } else {
            video.pause();
          }
        });
        observer.observe(video);
      } else {
        playBackground();
      }
    }

    if (pauseButton && video) {
      pauseButton.addEventListener('click', () => {
        if (video.paused) {
          userPausedVideo = false;
          playBackground();
        } else {
          userPausedVideo = true;
          video.pause();
          pauseButton.textContent = 'Reproducir fondo';
        }
      });
    }

    const mascot = document.querySelector('#ciclo-img');
    const mascotLink = document.querySelector('#ciclo-link');
    let mascotTimer;
    let mascotIsWaving = false;

    const restMascot = () => {
      if (!mascot) return;
      window.clearTimeout(mascotTimer);
      mascot.src = './images/ciclo/reposo.webp';
      mascotIsWaving = false;
    };

    const waveMascot = () => {
      if (!mascot || reducedMotion.matches || mascotIsWaving) return;
      mascotIsWaving = true;
      mascot.src = './images/ciclo/saludo.webp';
      mascotTimer = window.setTimeout(restMascot, 1700);
    };

    if (mascot) {
      window.addEventListener('load', () => {
        let alreadyGreeted = false;

        try {
          alreadyGreeted = window.sessionStorage.getItem('ciclo-saludo') === '1';
          if (!alreadyGreeted) {
            window.sessionStorage.setItem('ciclo-saludo', '1');
          }
        } catch {
          // El almacenamiento puede estar deshabilitado; no debe romper la página.
        }

        if (!alreadyGreeted) window.setTimeout(waveMascot, 450);
      });
    }

    mascotLink?.addEventListener('pointerenter', waveMascot);

    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        restMascot();
        video?.pause();
        if (pauseButton) pauseButton.hidden = true;
      } else {
        playBackground();
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
