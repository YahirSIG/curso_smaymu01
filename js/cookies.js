// Helpers de cookies para la restricción "una vez por día" (asistencia y comentario)

// Las cookies expiran al día siguiente del cierre del curso (6 de agosto de 2026)
const COOKIE_EXPIRES = new Date('2026-08-06T23:59:59').toUTCString();

export function getCookie(name) {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(name, value) {
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${COOKIE_EXPIRES}; path=/; SameSite=Lax`;
}
