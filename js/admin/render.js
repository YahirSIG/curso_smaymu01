// Render del panel admin: tarjetas de resumen y tablas por día
import { FECHAS_CURSO, DIAS } from '../config.js';
import { formatearFecha, renderEstrellas } from '../ui.js';

export function renderResumen(resumen, contenedor) {
    contenedor.innerHTML = DIAS.map(dia => `
        <div class="col-md-4">
            <div class="admin-card p-4 h-100">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h5 class="fw-bold text-uppercase font-mono small text-qgis-yellow mb-1">Día ${dia}</h5>
                        <span class="text-muted-light font-mono small">${FECHAS_CURSO[dia]}</span>
                    </div>
                    <span class="badge-dia px-2 py-1">${resumen[dia].asis} asis. · ${resumen[dia].com} com.</span>
                </div>
                <div class="d-flex gap-4 mt-3">
                    <div>
                        <div class="display-6 fw-black text-qgis-light">${resumen[dia].asis}</div>
                        <span class="text-muted-light font-mono small">Asistencias</span>
                    </div>
                    <div>
                        <div class="display-6 fw-black text-qgis-light">${resumen[dia].com}</div>
                        <span class="text-muted-light font-mono small">Comentarios</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

export function renderAsistencias(dia, asistencias) {
    const tbody = document.getElementById(`asistenciasDia${dia}`);
    if (!asistencias.length) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted font-mono small py-4">Sin asistencias registradas este día.</td></tr>';
        return;
    }
    tbody.innerHTML = asistencias.map((r, i) => `
        <tr>
            <td class="text-muted">${i + 1}</td>
            <td>${r.nombre}</td>
            <td class="font-mono small">${r.email}</td>
            <td class="font-mono small">${r.telefono || '—'}</td>
            <td class="font-mono small">${r.profesion || '—'}</td>
            <td class="font-mono small text-muted">${formatearFecha(r.created_at)}</td>
        </tr>
    `).join('');
}

export function renderComentarios(dia, comentarios, onEliminar) {
    const tbody = document.getElementById(`comentariosDia${dia}`);
    if (!comentarios.length) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted font-mono small py-4">Sin comentarios este día.</td></tr>';
        return;
    }
    tbody.innerHTML = comentarios.map((c, i) => `
        <tr>
            <td class="text-muted">${i + 1}</td>
            <td>${c.content}</td>
            <td>${renderEstrellas(c.rating || 0)}</td>
            <td class="font-mono small text-muted">${formatearFecha(c.created_at)}</td>
            <td class="text-end">
                <button class="btn btn-outline-danger btn-sm font-mono" data-eliminar="${c.id}" title="Eliminar comentario">
                    <i class="bi bi-trash3"></i>
                </button>
            </td>
        </tr>
    `).join('');

    tbody.querySelectorAll('[data-eliminar]').forEach(btn => {
        btn.addEventListener('click', () => onEliminar(btn.dataset.eliminar));
    });
}
