# 🪐 Planeta Escolar — versión estática

Portal escolar infantil con cuentos, leyendas, chistes, adivinanzas, experimentos
y calendario. Es un sitio **100% estático** (HTML + CSS + JavaScript), sin
servidor ni base de datos, listo para desplegar en Vercel.

## Estructura

```
PlanetaEscolar/
├── index.html            Página de bienvenida
├── login.html            Ingreso (valida contra el array de usuarios)
├── dashboard.html        Panel con todo el contenido
├── vercel.json           Configuración de despliegue
└── assets/
    ├── css/estilos.css   Todos los estilos del sitio
    └── js/
        ├── usuarios.js   ← ARRAY DE USUARIOS QUEMADOS (edítalo aquí)
        ├── auth.js       Ingreso, sesión y cierre de sesión
        └── app.js        Interacciones del panel
```

## Usuarios

El array está en `assets/js/usuarios.js`. Para agregar uno nuevo, copia un
bloque y cambia los valores:

```js
{
    usuario: 'nuevo',
    correo: 'nuevo@planetaescolar.edu',
    clave: 'clave123',
    nombre: 'Nombre Completo',
    rol: 'alumno',        // profesor | alumno | administrador
    grado: '4to A'
}
```

Se puede entrar con el **usuario** o con el **correo**, indistintamente.

| Usuario     | Contraseña     | Rol           |
|-------------|----------------|---------------|
| `admin`     | `admin123`     | administrador |
| `cramirez`  | `profe2026`    | profesor      |
| `mgomez`    | `directora2026`| profesor      |
| `sofia`     | `sofia123`     | alumno        |
| `mateo`     | `mateo123`     | alumno        |
| `lucas`     | `lucas123`     | alumno        |

> ⚠️ **Estas contraseñas son públicas.** `usuarios.js` se descarga al navegador
> de cualquier visitante, así que cualquiera puede leerlas desde el código
> fuente. Sirve para una demo escolar; no protege información real.

## Probar en tu computador

Abre `index.html` con doble clic. También puedes levantar un servidor local:

```bash
python -m http.server 8000
```

y entrar a `http://localhost:8000`.

## Desplegar en Vercel

**Opción A — desde la web (más fácil)**

1. Sube esta carpeta a un repositorio de GitHub.
2. Entra a [vercel.com/new](https://vercel.com/new) e importa el repositorio.
3. En *Framework Preset* deja **Other**. No toques *Build Command* ni
   *Output Directory* — Vercel publica los archivos tal cual.
4. Clic en **Deploy**.

**Opción B — desde la terminal**

```bash
npm i -g vercel
cd PlanetaEscolar
vercel
```

## Qué guarda y qué no

- La **sesión** se guarda en `sessionStorage`: se mantiene mientras el navegador
  esté abierto y se borra al cerrarlo.
- Las **opiniones, publicaciones, dibujos y cumpleaños** que se agregan desde los
  formularios se ven en pantalla pero **no se guardan**. Al recargar la página
  vuelve el contenido original.

Para que ese contenido persista se necesita un servidor con base de datos
(la versión Django del proyecto) o un servicio externo tipo Supabase/Firebase.
