import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const enviarSolicitudEvaluacion = async (datosFormulario) => {
  const codigoReferencia = `SOL-${Date.now().toString().slice(-6)}`;

  const templateParams = {
    user_name: datosFormulario.fullName?.trim() || '',
    user_email: datosFormulario.email?.trim() || '',
    user_phone: datosFormulario.phone?.trim() || '',
    tratamiento: datosFormulario.treatment || '',
    horario: datosFormulario.timeSlot || '',
    codigo_referencia: codigoReferencia,
  };

  await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
  return codigoReferencia;
};