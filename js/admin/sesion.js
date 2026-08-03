// Sesión JWT del panel admin (token guardado en sessionStorage, se pierde al cerrar la pestaña)

// Nombres de las claves del storage (NO son el token: el token real se guarda como valor)
const TOKEN_STORAGE_KEY = 'admin_token';
const ROLE_STORAGE_KEY = 'admin_role';

export function getToken() {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function getRole() {
    return sessionStorage.getItem(ROLE_STORAGE_KEY);
}

export function setToken(token, role) {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    sessionStorage.setItem(ROLE_STORAGE_KEY, role || '');
}

export function clearToken() {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(ROLE_STORAGE_KEY);
}

export function tieneSesion() {
    return !!getToken();
}
