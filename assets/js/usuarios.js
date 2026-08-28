/* ==========================================================
   Planeta Escolar - Usuarios quemados (hardcoded)
   ----------------------------------------------------------
   Edita, agrega o elimina usuarios directamente en este array.

   Campos de cada usuario:
     usuario    -> lo que se escribe en el campo "Usuario o Correo"
     correo     -> alternativa válida para ingresar (opcional)
     clave      -> contraseña
     nombre     -> nombre completo que se muestra en el panel
     rol        -> "profesor" | "alumno" | "administrador"
     grado      -> curso del alumno (vacío para profesores)

   ⚠️ IMPORTANTE: este archivo se descarga al navegador del
   visitante. Cualquier persona puede abrir el código fuente y
   leer estas contraseñas. Sirve para una demo escolar, NO para
   proteger información real.
   ========================================================== */

const USUARIOS = [
    {
        usuario: 'admin',
        correo: 'admin@planetaescolar.edu',
        clave: 'admin123',
        nombre: 'Administrador del Portal',
        rol: 'administrador',
        grado: ''
    },
    {
        usuario: 'cramirez',
        correo: 'carlos.ramirez@planetaescolar.edu',
        clave: 'profe2026',
        nombre: 'Prof. Carlos Ramírez',
        rol: 'profesor',
        grado: ''
    },
    {
        usuario: 'mgomez',
        correo: 'maria.gomez@planetaescolar.edu',
        clave: 'directora2026',
        nombre: 'Prof. María Gómez - Directora',
        rol: 'profesor',
        grado: ''
    },
    {
        usuario: 'sofia',
        correo: 'sofia.martinez@planetaescolar.edu',
        clave: 'sofia123',
        nombre: 'Sofía Martínez',
        rol: 'alumno',
        grado: '4to A'
    },
    {
        usuario: 'mateo',
        correo: 'mateo.morales@planetaescolar.edu',
        clave: 'mateo123',
        nombre: 'Mateo Morales',
        rol: 'alumno',
        grado: '5to B'
    },
    {
        usuario: 'lucas',
        correo: 'lucas.perez@planetaescolar.edu',
        clave: 'lucas123',
        nombre: 'Lucas Pérez',
        rol: 'alumno',
        grado: '3ro B'
    }
];
