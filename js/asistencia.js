// Modal de registro de asistencia (público)
import { apiPost } from './api.js';
import { setCookie } from './cookies.js';
import { NOMBRE_CURSO, DIAS_CURSO } from './config.js';
import { mostrarStatus, botonMarcado } from './ui.js';

export function initAsistencia() {
    const form = document.getElementById('asistenciaForm');
    const status = document.getElementById('asistenciaStatus');
    let diaActual = null;

    // Al abrir el modal, fijar el día seleccionado (botón con data-dia)
    document.querySelectorAll('[data-bs-target="#asistenciaModal"]').forEach(btn => {
        btn.addEventListener('click', () => {
            diaActual = parseInt(btn.dataset.dia, 10);
            document.getElementById('diaAsistencia').value = DIAS_CURSO[diaActual];
        });
    });

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // El backend no recibe "dia": la fecha de creación del registro es la relación con el día
        const formData = {
            nombre: document.getElementById('nombreAsistencia').value,
            email: document.getElementById('emailAsistencia').value,
            telefono: document.getElementById('telefonoAsistencia').value,
            profesion: document.getElementById('profesionAsistencia').value,
            curso: NOMBRE_CURSO
        };

        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i> ENVIANDO...';

        try {
            await apiPost('/curso/registrar', formData);

            setCookie(`asistencia_dia${diaActual}`, '1');
            const btnAsistencia = document.getElementById(`btnAsistencia${diaActual}`);
            if (btnAsistencia) botonMarcado(btnAsistencia, 'Registrado', 'bi-check-circle-fill');

            mostrarStatus(status, true, 'Asistencia registrada correctamente.');

            setTimeout(() => {
                const modalEl = document.getElementById('asistenciaModal');
                const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
                modal.hide();
                status.classList.add('d-none');
                form.reset();
            }, 1500);
        } catch (error) {
            mostrarStatus(status, false, 'Error al registrar. Intenta de nuevo.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i> REGISTRAR ASISTENCIA';

            setTimeout(() => {
                status.classList.add('d-none');
            }, 5000);
        }
    });
}
