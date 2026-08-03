// Entry point de la página pública: animaciones, estado de botones por cookie e inicialización de módulos
import { getCookie } from './cookies.js';
import { DIAS } from './config.js';
import { botonMarcado } from './ui.js';
import { initAsistencia } from './asistencia.js';
import { initComentarios } from './comentarios.js';

function initAnimaciones() {
    // 1. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
}

// Restricción "una vez por día": si la cookie existe, el botón del día queda marcado
function aplicarEstadoCookies() {
    DIAS.forEach(dia => {
        const btnAsistencia = document.getElementById(`btnAsistencia${dia}`);
        const btnComentar = document.getElementById(`btnComentar${dia}`);
        if (btnAsistencia && getCookie(`asistencia_dia${dia}`)) {
            botonMarcado(btnAsistencia, 'Registrado', 'bi-check-circle-fill');
        }
        if (btnComentar && getCookie(`comentario_dia${dia}`)) {
            botonMarcado(btnComentar, 'Comentado', 'bi-star-fill');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initAnimaciones();
    aplicarEstadoCookies();
    initAsistencia();
    initComentarios();
});
