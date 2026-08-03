// Entry point del panel admin: login, logout y orquestación de datos + render
import { apiPost, apiDelete, ApiError } from '../api.js';
import { DIAS } from '../config.js';
import { mostrarStatus } from '../ui.js';
import { getToken, setToken, clearToken, tieneSesion } from './sesion.js';
import {
    fetchRegistrations,
    fetchComentariosDia,
    agruparAsistencias,
    filtrarComentarios
} from './datos.js';
import { renderResumen, renderAsistencias, renderComentarios } from './render.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('loginSection');
    const panelSection = document.getElementById('panelSection');
    const loginForm = document.getElementById('loginForm');
    const loginStatus = document.getElementById('loginStatus');
    const btnLogout = document.getElementById('btnLogout');
    const alertFueraRango = document.getElementById('alertFueraRango');
    const fueraRangoTexto = document.getElementById('fueraRangoTexto');
    const resumenCards = document.getElementById('resumenCards');

    function mostrarPanel() {
        loginSection.classList.add('d-none');
        panelSection.classList.remove('d-none');
        btnLogout.classList.remove('d-none');
    }

    function mostrarLogin() {
        loginSection.classList.remove('d-none');
        panelSection.classList.add('d-none');
        btnLogout.classList.add('d-none');
    }

    function mostrarAvisoFueraRango(fueraRango) {
        if (fueraRango > 0) {
            fueraRangoTexto.textContent = `${fueraRango} registro(s) de asistencia fuera del rango del curso (3–5 de agosto de 2026) no se muestran.`;
            alertFueraRango.classList.remove('d-none');
        } else {
            alertFueraRango.classList.add('d-none');
        }
    }

    async function cargarDatos() {
        const [registrations, comentariosPorDia] = await Promise.all([
            fetchRegistrations(),
            Promise.all(DIAS.map(dia => fetchComentariosDia(dia)))
        ]);

        const { porDia, fueraRango } = agruparAsistencias(registrations);
        const resumen = {};

        DIAS.forEach(dia => {
            const comentarios = filtrarComentarios(comentariosPorDia[dia - 1]);
            renderAsistencias(dia, porDia[dia]);
            renderComentarios(dia, comentarios, eliminarComentario);
            resumen[dia] = { asis: porDia[dia].length, com: comentarios.length };
        });

        renderResumen(resumen, resumenCards);
        mostrarAvisoFueraRango(fueraRango);
    }

    async function eliminarComentario(commentId) {
        if (!confirm('¿Eliminar este comentario?')) return;
        try {
            await apiDelete(`/curso/comments/${commentId}`, getToken());
            await cargarDatos();
        } catch {
            alert('No se pudo eliminar el comentario.');
        }
    }

    function manejarErrorCarga(err) {
        if (err instanceof ApiError && err.status === 401) {
            clearToken();
            mostrarLogin();
        }
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i> VERIFICANDO...';

        try {
            const data = await apiPost('/login', {
                username: document.getElementById('loginUsuario').value,
                password: document.getElementById('loginPassword').value
            });
            setToken(data.access_token, data.role || '');
            loginStatus.classList.add('d-none');
            loginForm.reset();
            mostrarPanel();
            await cargarDatos();
        } catch {
            mostrarStatus(loginStatus, false, 'Credenciales inválidas.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="bi bi-box-arrow-in-right me-2"></i> INGRESAR';
        }
    });

    btnLogout.addEventListener('click', () => {
        clearToken();
        mostrarLogin();
        loginStatus.classList.add('d-none');
    });

    // Sesión ya activa (recarga de página): entrar directo
    if (tieneSesion()) {
        mostrarPanel();
        cargarDatos().catch(manejarErrorCarga);
    }
});
