// Acceso a datos del panel admin: fetch con JWT y filtrado por fecha del curso
import { apiGet } from '../api.js';
import { FECHAS_CURSO } from '../config.js';
import { getToken } from './sesion.js';

export function fechaDe(iso) {
    return iso ? iso.slice(0, 10) : '';
}

// Solo se consideran registros/comentarios dentro de las fechas del curso (3–5 ago 2026)
export function enRangoCurso(iso) {
    const f = fechaDe(iso);
    return f >= FECHAS_CURSO[1] && f <= FECHAS_CURSO[3];
}

export async function fetchRegistrations() {
    return apiGet('/curso/registrations', getToken());
}

export async function fetchComentariosDia(dia) {
    return apiGet(`/curso/comments/${dia}`);
}

// Agrupa asistencias por día usando la fecha del registro como relación
export function agruparAsistencias(registrations) {
    const porDia = { 1: [], 2: [], 3: [] };
    let fueraRango = 0;

    registrations.forEach(r => {
        if (enRangoCurso(r.created_at)) {
            const dia = Number(
                Object.keys(FECHAS_CURSO).find(d => FECHAS_CURSO[d] === fechaDe(r.created_at))
            );
            porDia[dia].push(r);
        } else {
            fueraRango++;
        }
    });

    return { porDia, fueraRango };
}

export function filtrarComentarios(comentarios) {
    return comentarios.filter(c => enRangoCurso(c.created_at));
}
