# Ahri Clinic — Plantilla Web Nivel 2 (Web Promocional Interactiva)

Plantilla web comercial **Nivel 2 (Web Promocional Interactiva)** diseñada para clínicas y consultorios de **Medicina Estética**, construida con React + Vite bajo criterios *mobile-first*, accesibilidad, seguridad web y envío de confirmaciones de seguimiento por correo mediante EmailJS.

> **Aviso importante de alcance (Nivel 2):** Esta plantilla no implementa bases de datos ni cuentas de usuario ni pasarelas de pago. El formulario de solicitud de evaluación envía una confirmación de seguimiento vía **EmailJS** en **Modo Demostración** (nunca confirma una cita médica real ni almacena historiales clínicos).

---

## 1. Qué incluye esta plantilla

- **Portada (Navbar y Hero):** Mensaje orientado a seguridad médica y resultados naturales, isotipo SVG propio (`Ahri Clinic`), menú móvil deslizable con submenús y selector de tema claro/oscuro.
- **Catálogo de Tratamientos con buscador y filtros combinables:** Buscador en tiempo real normalizado (sin distinción de tildes ni mayúsculas) sobre título, resumen, objetivo y detalles, combinado con filtros por categoría (`Facial`, `Corporal`, `Láser`) y objetivo estético (`Rejuvenecimiento`, `Manchas y Piel`, `Contorno`, `Depilación`), tarjetas limpias y modal **"Ver detalles"**.
- **Tu Atención en 3 Pasos:** Flujo clínico claro (*Antes*, *Durante* y *Después*).
- **Promociones / Paquetes Referenciales:** Tarjetas del mes etiquetadas explícitamente como precios referenciales de ejemplo con preselección directa hacia el formulario.
- **Staff Médico:** Grilla responsiva (2 columnas en móvil, 4 en escritorio) con encuadre calibrado y modal **"Ver perfil"**.
- **FAQ, Horarios, Redes y Mapa Referencial:** Acordeón de 8 preguntas frecuentes, horarios de atención, enlaces sociales referenciales de ejemplo y mapa embebido referencial en Lima.
- **Formulario de Solicitud de Evaluación (Nivel 2 — EmailJS + Ley N.° 29733):**
  - Captura únicamente datos mínimos de contacto: nombre completo, celular peruano de 9 dígitos, correo electrónico, tratamiento de interés, fecha preferida y franja horaria dinámica.
  - Bloquea fechas pasadas y domingos; en sábados habilita únicamente el turno mañana (`09:00 – 14:00`).
  - Excluye datos clínicos sensibles (sin historial médico, alergias ni carga de fotos) e incluye modal de Política de Privacidad demo y confirmación vía EmailJS con código de seguimiento.
- **Botón flotante circular de WhatsApp y Footer seguro:** Reserva inferior en el pie de página para evitar superposición en dispositivos móviles.
- **Cabeceras de seguridad HTTP:** Archivo `vercel.json` listo con `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff` y `Referrer-Policy: strict-origin-when-cross-origin`.

---

## 2. Requisitos, variables de entorno y comandos

- **Requisitos:** Node.js `>= 18` y `npm`.

### Variables de entorno (`.env.example`)

Copia `.env.example` a `.env` (ignorado por Git en `.gitignore`) y completa tus credenciales públicas de EmailJS:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

> Nunca subas tu archivo `.env` al repositorio ni incluyas credenciales privadas o correos personales en el código fuente.

### Comandos exactos

```bash
# Instalar dependencias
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
| Marca, textos del Hero, 3 pasos, horarios, WhatsApp, dirección, mapa, redes y Política de Privacidad | `src/data/siteConfig.js` |
| Tratamientos, categorías, objetivos y paquetes promocionales | `src/data/treatments.js` |
| Staff médico (nombres, especialidades, CMP y perfiles) | `src/data/staff.js` |
| Preguntas frecuentes (FAQ) | `src/data/faq.js` |
| Servicio de envío EmailJS y parámetros de plantilla | `src/services/emailService.js` |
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
3. Los contenedores ya cuentan con `object-fit: cover`, encuadre superior para retratos (`object-position`) y relación de aspecto fija (`aspect-ratio`) para evitar deformaciones.

### Cómo configurar WhatsApp y colores

- **WhatsApp:** En `src/data/siteConfig.js`, reemplaza `contact.whatsappNumber` por tu número con código de país y sin símbolos (ejemplo: `"51999888777"`).
- **Colores:** En `src/styles/variables.css`, ajusta `--color-primary`, `--color-accent`, `--bg-page`, `--bg-sand` y `--text-primary` dentro de `:root` (claro) y `[data-theme="dark"]` (oscuro).

---

## 4. Listado de datos de ejemplo que debes reemplazar antes de publicar

- **Nombre de marca:** `Ahri Clinic` (`src/data/siteConfig.js`).
- **Teléfono y WhatsApp:** `+51 900 000 000` / `51900000000` (`src/data/siteConfig.js`).
- **Correo electrónico:** `contacto@ahriclinic.demo` (`src/data/siteConfig.js`).
- **Dirección y mapa:** `Av. Ejemplo Clínico 123, Of. 402 — Distrito Referencial, Lima` y `mapEmbedUrl` (`src/data/siteConfig.js`).
- **Redes sociales:** Instagram, Facebook y TikTok de ejemplo con `https://example.com/...` (`src/data/siteConfig.js`).
- **Médicos y colegiaturas:** Todos los nombres y registros `CMP 00000 • Dato de ejemplo` (`src/data/staff.js`).
- **Precios promocionales:** `S/ 320`, `S/ 450`, `S/ 890` marcados como referenciales (`src/data/treatments.js`).
- **Política de Privacidad:** Agregar la razón social real, RUC y correo oficial de atención de derechos ARCO según la Ley N.° 29733 (`src/data/siteConfig.js`).

---

## 5. Integración de EmailJS y escalamiento futuro

El módulo `src/services/emailService.js` envía a EmailJS los parámetros `user_name`, `user_email`, `user_phone`, `tratamiento`, `horario` (fecha + franja concatenadas desde `EvaluationForm.jsx`) y `codigo_referencia`.

- Si deseas migrar en el futuro a un backend propio (Nivel 3) con agenda en tiempo real, reemplaza únicamente la llamada dentro de `enviarSolicitudEvaluacion` manteniendo la validación de datos mínimos y la restricción de **no solicitar historial clínico, diagnósticos ni fotos médicas** en formularios públicos sin cifrado y almacenamiento clínico certificado.
