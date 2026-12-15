# Mes de Don Bosco 2027 · Valdocco: casa, patio, escuela e iglesia

Propuesta educativa para el mes de Don Bosco (11–31 de enero de 2027) de la campaña de pastoral «Esta es tu casa».

- `index.html`: la propuesta completa (calendario, historias diarias con su ilustración, sesiones «Gente de Valdocco», película, fiesta y recursos).
- `pelicula.html`: reproductor de la película *Don Bosco* (2004) con los fragmentos del mes.
- `img/`: ilustraciones generadas con Canva.
- `.nojekyll`: hace que GitHub publique los archivos tal cual.

## Cómo subirla a GitHub Pages

### Opción A · Desde la web de GitHub (sin instalar nada)

1. Entra en <https://github.com> con tu cuenta y pulsa **New** (repositorio nuevo).
2. Ponle un nombre corto, por ejemplo `mes-don-bosco-2027`, déjalo en **Public** y pulsa **Create repository**.
3. En la página del repositorio vacío, pulsa **uploading an existing file**.
4. Arrastra **todo el contenido** de esta carpeta (los archivos y la carpeta `img`, no la carpeta que los contiene). El archivo `.nojekyll` está oculto en Windows: si no lo ves, no pasa nada, la web funciona igual.
5. Abajo, pulsa **Commit changes**.
6. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**, y pulsa **Save**.
7. En uno o dos minutos aparecerá arriba la dirección: `https://TU-USUARIO.github.io/mes-don-bosco-2027/`.

### Opción B · Con GitHub Desktop

1. Instala GitHub Desktop (<https://desktop.github.com>) e inicia sesión.
2. **File → Add local repository** y elige esta carpeta. Te dirá que no es un repositorio: pulsa **create a repository** y luego **Create repository**.
3. Pulsa **Publish repository**, desmarca *Keep this code private* y publica.
4. En la web del repositorio: **Settings → Pages → Deploy from a branch → main / (root) → Save**.

### Para actualizarla

Cambia los archivos de esta carpeta y vuelve a subirlos: en la web, **Add file → Upload files**; en GitHub Desktop, escribe un resumen, **Commit to main** y **Push origin**. GitHub Pages se actualiza sola en un par de minutos.

## Nota

La película se carga desde haciadios.com: si dejan de alojarla, los enlaces dejarán de funcionar.
