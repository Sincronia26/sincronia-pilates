# Sincronía Pilates — instalación con Firebase (gratis) + GitHub Pages

La app usa el **plan gratuito Spark** de Firebase: login con Google y base de datos Firestore. No usa Storage, así que **no hace falta cargar tarjeta**. Las fotos de estudios se achican y se guardan en la base de datos, y se aceptan PDF de hasta 700 KB.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app del estudio |
| `ficha.html` | La página que abre el alumno con el link de WhatsApp |
| `fb.js` | Conexión con Firebase (no se toca) |
| `config.js` | **Acá pegás la configuración de tu proyecto** |
| `firestore.rules` | Reglas de seguridad (se pegan en Firebase) |
| `manifest.json`, `icon-*.png` | Para instalarla en la pantalla de inicio del celular |
| `logo.png`, `wave.png` | Logo |

---

## 1. Crear el proyecto en Firebase

1. Entrá a **console.firebase.google.com** con la cuenta de Google del estudio.
2. **Agregar proyecto** → nombre: `sincronia-pilates`. Google Analytics no hace falta.
3. Queda en el plan **Spark (sin costo)**. No lo cambies.

## 2. Activar el login con Google

1. Menú **Compilación → Authentication → Comenzar**.
2. Pestaña **Método de acceso** → **Google** → **Habilitar** → elegí un email de asistencia → **Guardar**.

## 3. Crear la base de datos

1. **Compilación → Firestore Database → Crear base de datos**.
2. Ubicación: **southamerica-east1 (São Paulo)**, la más cercana. No se puede cambiar después.
3. Elegí **modo de producción**.

## 4. Pegar las reglas de seguridad (importante)

1. En Firestore, pestaña **Reglas**.
2. Borrá todo lo que hay y pegá el contenido de `firestore.rules`.
3. Arriba de todo, cambiá los dos emails de ejemplo por los **emails de Google de quienes van a usar la app** (en minúscula, entre comillas simples y separados por coma).
4. **Publicar**.

> Solo esos emails pueden ver alumnos, pagos y fichas. Para sumar a alguien más, agregás su email acá y volvés a publicar.

## 5. Conectar la app con tu proyecto

1. Tocá el engranaje → **Configuración del proyecto** → **General** → abajo, en **Tus apps**, tocá el ícono **`</>`** (Web).
2. Ponele un apodo (ej. `app`), **no** tildes Hosting y tocá **Registrar app**.
3. Te muestra un bloque `const firebaseConfig = { ... }`. Copiá lo que está **entre las llaves**.
4. Abrí `config.js` y reemplazá el bloque de ejemplo por el tuyo. Tiene que quedar así, con tus datos:

```js
export const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "sincronia-pilates.firebaseapp.com",
  projectId: "sincronia-pilates",
  storageBucket: "sincronia-pilates.firebasestorage.app",
  messagingSenderId: "123...",
  appId: "1:123...:web:abc..."
};
```

> Estos datos no son secretos. La seguridad la dan las reglas del paso 4.

## 6. Publicar en GitHub Pages

1. En **github.com** → **New repository** → nombre `sincronia-pilates` → **Public** → **Create repository**.
2. **Add file → Upload files** → arrastrá **todos** los archivos de esta carpeta (con `config.js` ya editado) → **Commit changes**.
3. **Settings → Pages** → en *Source* elegí **Deploy from a branch** → rama **main**, carpeta **/ (root)** → **Save**.
4. Esperá 1 o 2 minutos. La app queda en:
   **`https://TU-USUARIO.github.io/sincronia-pilates/`**

## 7. Autorizar el dominio en Firebase

1. Firebase → **Authentication → Configuración → Dominios autorizados → Agregar dominio**.
2. Escribí `TU-USUARIO.github.io` → **Agregar**.

Sin este paso, el botón "Ingresar con Google" da error.

## 8. Usarla en el celular

1. Abrí el link en el celular → **Ingresar con Google** con uno de los emails autorizados.
2. Menú del navegador → **Agregar a pantalla de inicio**. Queda como una app más.
3. En **Ajustes**: revisá el cupo por turno (viene en 4), poné un **PIN** para el modo alumno y descargá una **copia de seguridad** una vez por mes.

---

## Cómo funciona la ficha por WhatsApp

- En el alumno → **Ficha** → **Enviar ficha por WhatsApp**. Se abre WhatsApp con el mensaje y el link listos.
- El link es personal, **sirve una sola vez** y **vence a los 7 días**. El alumno no necesita cuenta.
- Cuando lo envía, la ficha **se carga sola** la próxima vez que se abre la app, y el link deja de funcionar.
- Para que corrija algo: **Enviar ficha por WhatsApp** de nuevo (el link anterior se anula).
- Un link enviado se puede **Anular** desde la ficha del alumno.

## Límites del plan gratis

Para un estudio sobra: 50.000 lecturas y 20.000 escrituras por día, y 1 GB de datos. Si algún día se superan, Firebase corta hasta el día siguiente; no cobra nada porque no hay tarjeta cargada.

## Para hacer cambios más adelante

Editás el archivo en GitHub (o subís la versión nueva con **Upload files**) y en 1 o 2 minutos se actualiza en todos los celulares. Los datos no se tocan.
