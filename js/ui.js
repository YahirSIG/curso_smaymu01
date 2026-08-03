// Helpers visuales compartidos entre la web pública y el panel admin

export function mostrarStatus(el, ok, mensaje) {
    el.className = `alert rounded-0 border-0 font-mono small animate-fade-in mt-3 ${ok ? 'alert-success' : 'alert-danger'}`;
    el.innerHTML = `<i class="bi ${ok ? 'bi-check-circle-fill' : 'bi-exclamation-triangle-fill'} me-2"></i>${mensaje}`;
}

// Marca un botón de día como completado (deshabilitado)
export function botonMarcado(btn, texto, icono) {
    btn.disabled = true;
    btn.classList.remove('btn-qgis-primary', 'btn-outline-qgis');
    btn.classList.add('btn-success');
    btn.innerHTML = `<i class="bi ${icono} me-2"></i>${texto}`;
}

export function formatearFecha(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    return d.toLocaleString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}

// HTML de 5 estrellas (llenas naranjas, vacías grises)
export function renderEstrellas(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        const cls = i <= rating ? 'bi-star-fill text-qgis-light' : 'bi-star text-muted';
        html += `<i class="bi ${cls}"></i>`;
    }
    return html;
}
