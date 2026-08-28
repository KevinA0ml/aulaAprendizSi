/* ==========================================================
   Planeta Escolar - Ingreso y sesión
   ----------------------------------------------------------
   Valida contra el array USUARIOS de usuarios.js y guarda la
   sesión en sessionStorage (se borra al cerrar el navegador).
   ========================================================== */

const CLAVE_SESION = 'planetaEscolar.sesion';

/* Busca un usuario por nombre de usuario o correo (sin distinguir mayúsculas) */
function buscarUsuario(identificador) {
    const buscado = identificador.trim().toLowerCase();
    return USUARIOS.find(function (u) {
        return u.usuario.toLowerCase() === buscado ||
               (u.correo && u.correo.toLowerCase() === buscado);
    });
}

/* Valida credenciales. Devuelve el usuario si son correctas, o null. */
function validarCredenciales(identificador, clave) {
    const usuario = buscarUsuario(identificador);
    if (usuario && usuario.clave === clave) {
        return usuario;
    }
    return null;
}

/* Guarda la sesión (sin la contraseña) */
function iniciarSesion(usuario) {
    const sesion = {
        usuario: usuario.usuario,
        nombre: usuario.nombre,
        rol: usuario.rol,
        grado: usuario.grado
    };
    sessionStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
}

/* Devuelve la sesión activa o null */
function obtenerSesion() {
    try {
        const datos = sessionStorage.getItem(CLAVE_SESION);
        return datos ? JSON.parse(datos) : null;
    } catch (e) {
        return null;
    }
}

/* Cierra la sesión y vuelve al ingreso */
function cerrarSesion() {
    sessionStorage.removeItem(CLAVE_SESION);
    window.location.href = 'login.html';
}

/* Protege una página: si no hay sesión, manda al ingreso */
function exigirSesion() {
    const sesion = obtenerSesion();
    if (!sesion) {
        window.location.href = 'login.html';
        return null;
    }
    return sesion;
}

/* Maneja el envío del formulario de ingreso */
function procesarIngreso(e) {
    e.preventDefault();

    const identificador = document.getElementById('campoUsuario').value;
    const clave = document.getElementById('campoClave').value;
    const cajaError = document.getElementById('mensajeError');

    const usuario = validarCredenciales(identificador, clave);

    if (usuario) {
        iniciarSesion(usuario);
        window.location.href = 'dashboard.html';
    } else {
        cajaError.textContent = '⚠️ Usuario o contraseña incorrectos. Revisa e intenta de nuevo.';
        cajaError.style.display = 'block';
        document.getElementById('campoClave').value = '';
    }
}
