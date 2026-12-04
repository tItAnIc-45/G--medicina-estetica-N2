# Ahri Clinic — Plantilla Web Nivel 1 (Web Promocional)

Plantilla web comercial **Nivel 1 (Web Promocional)** diseñada para clínicas y consultorios de **Medicina Estética**, construida con React + Vite bajo criterios *mobile-first*, accesibilidad y seguridad web básica.

> **Aviso importante de alcance (Nivel 1):** Esta plantilla funciona completamente en el navegador **sin backend, sin base de datos, sin inicio de sesión y sin pasarela de pagos**. El formulario de solicitud de evaluación opera en **Modo Demostración** (simula la validación localmente y nunca confirma citas reales ni envía datos a terceros).

---

## 1. Qué incluye esta plantilla

- **Portada (Navbar y Hero):** Mensaje orientado a seguridad médica y resultados naturales, menú móvil deslizable con submenús y selector de tema claro/oscuro.
- **Catálogo de Tratamientos con filtros combinables:** Filtra por categoría (`Facial`, `Corporal`, `Láser`) y objetivo estético (`Rejuvenecimiento`, `Manchas y Piel`, `Contorno`, `Depilación`), con tarjetas limpias y modal **"Ver detalles"** (en qué consiste, evaluación previa y cuidados básicos).
- **Tu Atención en 3 Pasos:** Flujo clínico claro (*Antes*, *Durante* y *Después*).
- **Promociones / Paquetes Referenciales:** Tarjetas del mes etiquetadas explícitamente como precios referenciales de ejemplo.
- **Staff Médico:** Grilla responsiva (2 columnas limpias en móvil, 4 en escritorio) con modal **"Ver perfil"**.
- **FAQ, Horarios y Ubicación:** Acordeón interactivo, horarios de atención y sede referencial.
- **Formulario de Solicitud de Evaluación (Modo Demostración + Ley N.° 29733):** Captura solo datos mínimos de contacto (nombre, teléfono, correo, tratamiento y franja horaria), excluye datos clínicos sensibles (sin historial médico, alergias ni carga de fotos) e incluye modal de Política de Privacidad demo.
- **Botón flotante de WhatsApp y Footer seguro:** Espacio inferior reservado en el pie de página para evitar superposición en dispositivos móviles.
- **Cabeceras de seguridad HTTP:** Archivo `vercel.json` listo con `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 2. Requisitos y comandos exactos

- **Requisitos:** Node.js `>= 18` y `npm`.

```bash
# Instalar dependencias (recomendado en CI o despliegues reproducibles)
npm ci

# Iniciar entorno de desarrollo local
npm run dev

# Verificar calidad de código con ESLint (0 errores y 0 advertencias)
npm run lint

# Generar compilación de producción en dist/
npm run build

# Previsualizar localmente la compilación generada
npm run preview
```

---

## 3. Guía rápida de personalización

| Qué deseas cambiar | Archivo a editar |
|---|---|
| Marca, textos del Hero, 3 pasos, horarios, WhatsApp, dirección, Política de Privacidad | `src/data/siteConfig.js` |
| Tratamientos, categorías, objetivos y paquetes promocionales | `src/data/treatments.js` |
| Staff médico (nombres, especialidades, CMP y perfiles) | `src/data/staff.js` |
| Preguntas frecuentes (FAQ) | `src/data/faq.js` |
| Paleta de colores (modo claro y oscuro) y tipografías | `src/styles/variables.css` |
| Logo e isotipo de pestaña | `public/favicon.svg` |
| Imágenes editoriales y fotos reales | Carpeta `public/img/` |

### Dónde reemplazar las imágenes por tus propias fotos

Todas las imágenes de portada, tratamientos y staff se encuentran en la carpeta **`public/img/`** en formato `.jpg` (13 archivos únicos):
- **Portada:** `hero-clinica.jpg`
- **Tratamientos:** `tratamiento-colageno.jpg`, `tratamiento-facial.jpg`, `tratamiento-armonizacion.jpg`, `tratamiento-radiofrecuencia.jpg`, `tratamiento-corporal.jpg`, `tratamiento-laser.jpg`, `tratamiento-fotorejuvenecimiento.jpg` y `tratamiento-depilacion.jpg`
- **Staff médico:** `staff-1.jpg` a `staff-4.jpg`

Para usar tus propias fotografías reales o libres de derechos:
1. Guarda tus imágenes optimizadas (`.jpg` o `.webp`) dentro de **`public/img/`** (puedes sobrescribir los nombres existentes o usar nombres nuevos).
2. Si cambias los nombres de archivo, actualiza las rutas correspondientes en `src/data/siteConfig.js` (`hero.image`), `src/data/treatments.js` (`image`) y `src/data/staff.js` (`avatar`).
3. Los contenedores ya cuentan con `object-fit: cover`, encuadre superior para retratos (`object-position: center 18%`) y relación de aspecto fija (`aspect-ratio`) para evitar deformaciones.

### Cómo configurar WhatsApp y colores

- **WhatsApp:** En `src/data/siteConfig.js`, reemplaza `contact.whatsappNumber` por tu número con código de país y sin símbolos (ejemplo: `"51999888777"`).
- **Colores:** En `src/styles/variables.css`, ajusta `--color-primary`, `--color-accent`, `--bg-page`, `--bg-sand` y `--text-primary` dentro de `:root` (claro) y `[data-theme="dark"]` (oscuro).

---

## 4. Listado de datos de ejemplo que debes reemplazar antes de publicar

- **Nombre de marca:** `Ahri Clinic` (`src/data/siteConfig.js`).
- **Teléfono y WhatsApp:** `+51 900 000 000` / `51900000000` (`src/data/siteConfig.js`).
- **Correo electrónico:** `contacto@ahriclinic.demo` (`src/data/siteConfig.js`).
- **Dirección y cobertura:** `Av. Ejemplo Clínico 123, Of. 402 — Distrito Referencial, Lima` (`src/data/siteConfig.js`).
- **Médicos y colegiaturas:** Todos los nombres y registros `CMP 00000 • Dato de ejemplo` (`src/data/staff.js`).
- **Precios promocionales:** `S/ 320`, `S/ 450`, `S/ 890` marcados como referenciales (`src/data/treatments.js`).
- **Política de Privacidad:** Agregar la razón social real, RUC y correo oficial de atención de derechos ARCO según la Ley N.° 29733 (`src/data/siteConfig.js`).

---

## 5. Cómo conectar el formulario demo a un servicio real en el futuro

El componente `src/sections/EvaluationForm.jsx` actualmente valida los campos y ejecuta `setDemoResult(...)` de forma local. Para conectarlo en producción:

1. **Opción sin backend propio (Web3Forms / Formspree / Endpoint HTTPS propio):**
   - Guarda la URL o clave pública en una variable de entorno `VITE_CONTACT_ENDPOINT` dentro de `.env` (excluido por `.gitignore`).
   - En `handleSubmit`, reemplaza la simulación local por una petición `fetch(import.meta.env.VITE_CONTACT_ENDPOINT, { method: "POST", ... })` con manejo de estado `loading` y errores de red.
2. **Opción redirección a WhatsApp:**
   - Usa `buildWhatsAppUrl(...)` de `src/data/siteConfig.js` para abrir una conversación prellenada con el nombre, tratamiento y franja seleccionada.
3. **Recomendación de seguridad:** Mantén la restricción de **no solicitar historial clínico, diagnósticos ni fotos médicas** en formularios web públicos sin cifrado extremo y backend clínico certificado.
