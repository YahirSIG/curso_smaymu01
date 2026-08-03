// Modal de comentarios y valoración por día (público)
import { apiGet, apiPost } from './api.js';
import { setCookie } from './cookies.js';
import { DIAS_CURSO } from './config.js';
import { mostrarStatus, botonMarcado, formatearFecha, renderEstrellas } from './ui.js';

export function initComentarios() {
    const modalEl = document.getElementById('comentarioModal');
    if (!modalEl) return;

    const form = document.getElementById('comentarioForm');
    const status = document.getElementById('comentarioStatus');
    const lista = document.getElementById('comentariosLista');
    const estrellas = document.getElementById('ratingEstrellas');
    const ratingTexto = document.getElementById('ratingTexto');
    const diaLabel = document.getElementById('comentarioDiaLabel');

    let diaActual = null;
    let ratingSeleccionado = 0;

    function pintarEstrellas(activas) {
        estrellas.querySelectorAll('i').forEach(star => {
            const valor = parseInt(star.dataset.valor, 10);
            star.className = `bi ${valor <= activas ? 'bi-star-fill text-qgis-light' : 'bi-star text-muted'}`;
        });
    }

    function renderComentarios(comentarios) {
        if (!comentarios.length) {
            lista.innerHTML = '<p class="text-muted-light font-mono small text-center mb-0">Sin comentarios aún para este día.</p>';
            return;
        }
        lista.innerHTML = comentarios.map(c => `
            <div class="comentario-item">
                <div class="comentario-stars">${renderEstrellas(c.rating || 0)}</div>
                <p class="mb-1">${c.content}</p>
                <small class="text-muted font-mono">${formatearFecha(c.created_at)}</small>
            </div>
        `).join('');
    }

    async function abrirModal(btn) {
        diaActual = parseInt(btn.dataset.dia, 10);
        diaLabel.textContent = DIAS_CURSO[diaActual].replace('Día ', '');
        form.reset();
        ratingSeleccionado = 0;
        pintarEstrellas(0);
        ratingTexto.textContent = 'Selecciona 1–5';
        status.classList.add('d-none');

        try {
            renderComentarios(await apiGet(`/curso/comments/${diaActual}`));
        } catch {
            lista.innerHTML = '<p class="text-danger font-mono small text-center mb-0">No se pudieron cargar los comentarios.</p>';
        }
    }

    document.querySelectorAll('[data-bs-target="#comentarioModal"]').forEach(btn => {
        btn.addEventListener('click', () => abrirModal(btn));
    });

    estrellas.querySelectorAll('i').forEach(star => {
        star.addEventListener('mouseenter', () => {
            pintarEstrellas(parseInt(star.dataset.valor, 10));
        });
        star.addEventListener('click', () => {
            ratingSeleccionado = parseInt(star.dataset.valor, 10);
            pintarEstrellas(ratingSeleccionado);
            ratingTexto.textContent = `${ratingSeleccionado} de 5`;
        });
    });

    estrellas.addEventListener('mouseleave', () => {
        pintarEstrellas(ratingSeleccionado);
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const content = document.getElementById('comentarioTexto').value.trim();
        if (!content) {
            mostrarStatus(status, false, 'El comentario no puede estar vacío.');
            return;
        }
        if (ratingSeleccionado < 1 || ratingSeleccionado > 5) {
            mostrarStatus(status, false, 'Selecciona una valoración de 1 a 5.');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i> ENVIANDO...';

        try {
            await apiPost('/curso/comments', {
                dia: diaActual,
                content,
                rating: ratingSeleccionado
            });

            setCookie(`comentario_dia${diaActual}`, '1');
            const btnComentar = document.getElementById(`btnComentar${diaActual}`);
            if (btnComentar) botonMarcado(btnComentar, 'Comentado', 'bi-star-fill');

            mostrarStatus(status, true, 'Comentario guardado correctamente.');
            form.reset();
            ratingSeleccionado = 0;
            pintarEstrellas(0);

            const modal = bootstrap.Modal.getInstance(modalEl);
            setTimeout(() => {
                modal.hide();
                status.classList.add('d-none');
            }, 1500);
        } catch (error) {
            mostrarStatus(status, false, error.message || 'Error al guardar el comentario.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i> ENVIAR COMENTARIO';
        }
    });

    modalEl.addEventListener('hidden.bs.modal', () => {
        lista.innerHTML = '';
    });
}
