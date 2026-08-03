// Cliente HTTP de la API del curso
// Endpoints usados (sin modificar el backend):
//   POST   /curso/registrar          → asistencia (público)
//   GET    /curso/comments/{dia}     → comentarios por día (público)
//   POST   /curso/comments           → nuevo comentario (público)
//   GET    /curso/registrations      → asistencias (requiere JWT)
//   DELETE /curso/comments/{id}      → eliminar comentario (requiere JWT)
//   POST   /login                    → token JWT (panel admin)

const API_BASE_URL = 'https://sigetux.tuxtla.gob.mx/api';

export class ApiError extends Error {
    constructor(status, detail) {
        super(detail || `Error HTTP ${status}`);
        this.status = status;
    }
}

function headers(token = null) {
    const h = { 'Content-Type': 'application/json' };
    if (token) h.Authorization = `Bearer ${token}`;
    return h;
}

async function request(path, options = {}) {
    const res = await fetch(`${API_BASE_URL}${path}`, options);
    if (!res.ok) {
        let detail = null;
        try {
            const data = await res.json();
            if (data && data.detail) detail = data.detail;
        } catch { /* respuesta sin cuerpo JSON */ }
        throw new ApiError(res.status, detail);
    }
    if (res.status === 204) return null;
    return res.json();
}

export function apiGet(path, token = null) {
    return request(path, { headers: headers(token) });
}

export function apiPost(path, body, token = null) {
    return request(path, { method: 'POST', headers: headers(token), body: JSON.stringify(body) });
}

export function apiDelete(path, token = null) {
    return request(path, { method: 'DELETE', headers: headers(token) });
}
