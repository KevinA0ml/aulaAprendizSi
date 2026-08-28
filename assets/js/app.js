/* ==========================================================
   Planeta Escolar - Interacciones del panel
   ----------------------------------------------------------
   Todo ocurre en el navegador: lo que se agrega aquí se ve en
   pantalla pero NO se guarda. Al recargar la página vuelve al
   contenido original.
   ========================================================== */

/* Crea el botón de eliminar de una tarjeta */
function crearBotonEliminar(texto) {
    const boton = document.createElement('button');
    boton.className = 'btn-eliminar-profe';
    boton.textContent = texto || '🗑️ Eliminar';
    boton.addEventListener('click', function () {
        boton.parentElement.remove();
    });
    return boton;
}

/* Crea el recuadro de emojis temáticos */
function crearIlustracion(emojis) {
    const div = document.createElement('div');
    div.className = 'story-illustration';
    div.textContent = emojis;
    return div;
}

/* Crea el párrafo "<strong>Autor:</strong> texto" de forma segura */
function crearParrafoAutor(autor, texto, entreComillas) {
    const p = document.createElement('p');
    const fuerte = document.createElement('strong');
    fuerte.textContent = autor + ':';
    p.appendChild(fuerte);
    p.appendChild(document.createTextNode(
        entreComillas ? ' "' + texto + '"' : ' ' + texto
    ));
    return p;
}

/* ---------- Opiniones de los estudiantes ---------- */
function agregarOpinion(e, form) {
    e.preventDefault();

    const inputs = form.querySelectorAll('input, textarea');
    const autor = inputs[0].value;
    const comentario = inputs[1].value;

    const lista = form.parentElement.querySelector('.lista-opiniones');
    const nuevoItem = document.createElement('div');
    nuevoItem.className = 'opinion-item';

    const fuerte = document.createElement('strong');
    fuerte.textContent = autor + ':';
    nuevoItem.appendChild(fuerte);
    nuevoItem.appendChild(document.createTextNode(' ' + comentario));

    lista.appendChild(nuevoItem);
    form.reset();
}

/* ---------- Publicaciones de profesores ---------- */
function agregarEntrevista(e) {
    e.preventDefault();

    const autorProfe = document.getElementById('nombreProfe').value;
    const tituloProfe = document.getElementById('tituloProfe').value;
    const textoProfe = document.getElementById('textoProfe').value;

    const contenedor = document.getElementById('contenedor-entrevistas');
    const nuevaTarjeta = document.createElement('div');
    nuevaTarjeta.className = 'story-card';

    const titulo = document.createElement('h3');
    titulo.textContent = tituloProfe;

    nuevaTarjeta.appendChild(crearBotonEliminar());
    nuevaTarjeta.appendChild(crearIlustracion('🎙️📝✨'));
    nuevaTarjeta.appendChild(titulo);
    nuevaTarjeta.appendChild(crearParrafoAutor(autorProfe, textoProfe, true));

    contenedor.insertBefore(nuevaTarjeta, contenedor.firstChild);
    document.getElementById('formEntrevista').reset();
    alert('¡Entrevista o publicación agregada con éxito en el portal!');
}

/* ---------- Galería de pequeños artistas ---------- */
function agregarArte(e) {
    e.preventDefault();

    const nombreAlumno = document.getElementById('nombreAlumno').value;
    const tituloArte = document.getElementById('tituloArte').value;
    const textoArte = document.getElementById('textoArte').value;
    const inputArchivo = document.getElementById('archivoArte');

    if (inputArchivo.files && inputArchivo.files[0]) {
        const reader = new FileReader();
        reader.onload = function (evento) {
            crearTarjetaArte(nombreAlumno, tituloArte, textoArte, evento.target.result);
        };
        reader.readAsDataURL(inputArchivo.files[0]);
    } else {
        crearTarjetaArte(nombreAlumno, tituloArte, textoArte, null);
    }
}

function crearTarjetaArte(nombre, titulo, texto, imagenSrc) {
    const contenedor = document.getElementById('contenedor-arte');
    const nuevaTarjeta = document.createElement('div');
    nuevaTarjeta.className = 'story-card';

    nuevaTarjeta.appendChild(crearBotonEliminar());

    if (imagenSrc) {
        const img = document.createElement('img');
        img.src = imagenSrc;
        img.className = 'uploaded-img';
        img.alt = 'Dibujo del alumno';
        nuevaTarjeta.appendChild(img);
    } else {
        nuevaTarjeta.appendChild(crearIlustracion('🎨🖌️🌟'));
    }

    const tituloEl = document.createElement('h3');
    tituloEl.textContent = titulo;
    nuevaTarjeta.appendChild(tituloEl);
    nuevaTarjeta.appendChild(crearParrafoAutor(nombre, texto, true));

    contenedor.insertBefore(nuevaTarjeta, contenedor.firstChild);
    document.getElementById('formArte').reset();
    alert('¡Tu obra de arte y archivo se han publicado en la galería!');
}

/* ---------- Cumpleaños ---------- */
function agregarCumpleanos(e) {
    e.preventDefault();

    const nombreCumple = document.getElementById('nombreCumple').value;
    const fechaCumple = document.getElementById('fechaCumple').value;

    const listaCumple = document.getElementById('lista-cumpleanos');
    const nuevoItem = document.createElement('div');
    nuevoItem.className = 'opinion-item';
    nuevoItem.style.borderLeftColor = '#ec4899';

    const fuerte = document.createElement('strong');
    fuerte.textContent = nombreCumple + ':';
    nuevoItem.appendChild(fuerte);
    nuevoItem.appendChild(document.createTextNode(' ' + fechaCumple + ' 🎉 '));

    const botonBorrar = crearBotonEliminar('🗑️ Borrar');
    botonBorrar.style.padding = '2px 6px';
    botonBorrar.style.fontSize = '11px';
    nuevoItem.appendChild(botonBorrar);

    listaCumple.appendChild(nuevoItem);
    document.getElementById('formCumple').reset();
    alert('¡El cumpleaños se ha publicado con éxito en la lista!');
}

/* ---------- Adivinanzas ---------- */
function revelarRespuesta(boton) {
    const respuestaDiv = boton.nextElementSibling;
    if (respuestaDiv.style.display === 'block') {
        respuestaDiv.style.display = 'none';
        boton.textContent = '💡 Ver Respuesta';
    } else {
        respuestaDiv.style.display = 'block';
        boton.textContent = '🙈 Ocultar Respuesta';
    }
}

/* ---------- Arranque del panel ---------- */
document.addEventListener('DOMContentLoaded', function () {
    const sesion = exigirSesion();
    if (!sesion) return;

    const saludo = document.getElementById('usuarioActivo');
    if (saludo) {
        saludo.textContent = '👋 ' + sesion.nombre +
            (sesion.grado ? ' (' + sesion.grado + ')' : '');
    }

    /* Botones "Eliminar" que ya vienen escritos en el HTML */
    document.querySelectorAll('.btn-eliminar-profe').forEach(function (boton) {
        boton.addEventListener('click', function () {
            boton.parentElement.remove();
        });
    });

    /* Botones "Ver Respuesta" de las adivinanzas */
    document.querySelectorAll('.btn-respuesta').forEach(function (boton) {
        boton.addEventListener('click', function () {
            revelarRespuesta(boton);
        });
    });

    /* Formularios de opinión de cada cuento o leyenda */
    document.querySelectorAll('.comment-form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            agregarOpinion(e, form);
        });
    });

    /* Formularios principales */
    document.getElementById('formEntrevista').addEventListener('submit', agregarEntrevista);
    document.getElementById('formArte').addEventListener('submit', agregarArte);
    document.getElementById('formCumple').addEventListener('submit', agregarCumpleanos);

    /* Cerrar sesión */
    document.getElementById('btnCerrarSesion').addEventListener('click', cerrarSesion);
});
