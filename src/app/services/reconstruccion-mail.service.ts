import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { QuoteRequest } from '../shared/quote-form/quote-form';


/** Endpoint del backend que envía el correo */
const ENDPOINT = 'https://api.redautoshop.com.ar/pedidos/emailreconstruccion';
// const ENDPOINT = 'https://api.redautoshop.com.ar/pedidos/emailA';

/**
 * Logo del encabezado del correo. Tiene que ser una URL pública y absoluta
 * (los clientes de correo no pueden leer /assets de la app).
 * TODO: reemplazar por el dominio real.
 */
const LOGO_URL = 'https://guerrinisa.com/assets/images/brand-guerrini/reconstruccion.png';

/** Datos de contacto que aparecen al pie del correo */
const CONTACTO = {
    telefono: '(0261) 405-3000 opción 2',
    telefonoHref: 'tel:+542614053000,2',
    direccion: 'Calle Diamante 370, Godoy Cruz, Mendoza',
    web: 'https://www.guerrinisa.com.ar',
};

/** Paleta Guerrini Reconstrucción (los correos solo aceptan estilos en línea) */
const COLOR = {
    verde: '#488227',
    verdeOscuro: '#325f1a',
    verdeClaro: '#5fa519',
    negro: '#111111',
    gris: '#5f6368',
    grisClaro: '#f2f2f2',
    borde: '#e5e7eb',
};

const FUENTE = "Montserrat, 'Segoe UI', Arial, Helvetica, sans-serif";

/**
 * Forma de "envio" que espera el backend (la misma que usa el envío de AutoShop:
 * name, surname, dni, email, numeroFactura, fechaFactura, phone, message).
 * Los campos que el form de Reconstrucción no pide van vacíos.
 */
export interface EnvioBackend {
    name: string;
    surname: string;
    dni: string;
    email: string;
    numeroFactura: string;
    fechaFactura: string;
    phone: string;
    message: string;
    provincia: string;
}

export interface MailPayload {
    envio: EnvioBackend;
    cliente: string;
    subject: string;
    body: string;
    text: string;
}

@Injectable({ providedIn: 'root' })
export class ReconstruccionMailService {
    private readonly http = inject(HttpClient);

    /** Envía la solicitud de cotización de Reconstrucción con su correo de confirmación */
    enviarSolicitud(form: QuoteRequest): Observable<unknown> {
        const payload: MailPayload = {
            envio: toEnvioBackend(form),
            cliente: form.email,
            subject: `Recibimos tu solicitud de cotización · Guerrini Reconstrucción --${form.provincia}--`,
            body: buildHtml(form),
            text: buildText(form),
        };

        return this.http.post(ENDPOINT, payload);
    }
}

/** Pasa los campos del formulario a los nombres que usa el backend */
function toEnvioBackend(form: QuoteRequest): EnvioBackend {
    return {
        name: form.nombre,
        surname: '',
        dni: '',
        email: form.email,
        numeroFactura: '',
        fechaFactura: '',
        phone: form.telefono,
        message: `Provincia: ${form.provincia}\n\n${form.detalle}`,
        provincia: form.provincia,
    };
}

/* ------------------------------------------------------------------ */
/* Plantilla                                                           */
/* ------------------------------------------------------------------ */

/** Evita que lo que escribe el usuario rompa el HTML o inyecte etiquetas */
function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function fechaActual(): string {
    return new Date().toLocaleString('es-AR', {
        timeZone: 'America/Argentina/Buenos_Aires',
        dateStyle: 'long',
        timeStyle: 'short',
    });
}

function fila(label: string, value: string): string {
    return `
    <tr>
      <td style="padding:12px 0;border-bottom:1px solid ${COLOR.borde};width:38%;vertical-align:top;font-family:${FUENTE};font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${COLOR.gris};">
        ${label}
      </td>
      <td style="padding:12px 0;border-bottom:1px solid ${COLOR.borde};vertical-align:top;font-family:${FUENTE};font-size:14px;font-weight:600;color:${COLOR.negro};">
        ${value}
      </td>
    </tr>`;
}

function buildHtml(form: QuoteRequest): string {
    const nombre = escapeHtml(form.nombre);
    const email = escapeHtml(form.email);
    const telefono = escapeHtml(form.telefono);
    const provincia = escapeHtml(form.provincia);
    const detalle = escapeHtml(form.detalle);

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Recibimos tu solicitud de cotización</title>
</head>
<body style="margin:0;padding:0;background-color:${COLOR.grisClaro};">
  <!-- Texto de vista previa (se ve en la bandeja de entrada, no en el correo) -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
    Hola ${nombre}, recibimos tu solicitud y un asesor se va a comunicar con vos a la brevedad.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${COLOR.grisClaro};">
    <tr>
      <td align="center" style="padding:32px 12px;">

        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;">
          <!-- Franja verde -->
          <tr>
            <td style="height:6px;background-color:${COLOR.verde};line-height:6px;font-size:0;">&nbsp;</td>
          </tr>

          <!-- Logo -->
          <tr>
            <td align="center" style="padding:32px 32px 8px;">
              <img src="${LOGO_URL}" alt="Guerrini Reconstrucción" width="220" style="display:block;width:220px;max-width:100%;height:auto;border:0;">
            </td>
          </tr>

          <!-- Título -->
          <tr>
            <td style="padding:16px 32px 0;text-align:center;">
              <p style="margin:0 0 8px;font-family:${FUENTE};font-size:12px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:${COLOR.verde};">
                Solicitud de cotización
              </p>
              <h1 style="margin:0;font-family:${FUENTE};font-size:24px;line-height:1.3;font-weight:800;color:${COLOR.negro};">
                ¡Gracias, ${nombre}!
              </h1>
              <p style="margin:12px 0 0;font-family:${FUENTE};font-size:15px;line-height:1.6;color:${COLOR.gris};">
                Recibimos tu solicitud de reconstrucción de neumáticos.<br>
                Un asesor de nuestra planta se va a comunicar con vos a la brevedad.
              </p>
            </td>
          </tr>

          <!-- Datos -->
          <tr>
            <td style="padding:28px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${fila('Nombre', nombre)}
                ${fila('Correo', email)}
                ${fila('Teléfono', telefono)}
                ${fila('Provincia', provincia)}
                ${fila('Fecha', fechaActual())}
              </table>
            </td>
          </tr>

          <!-- Detalle -->
          <tr>
            <td style="padding:24px 32px 0;">
              <p style="margin:0 0 8px;font-family:${FUENTE};font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:${COLOR.gris};">
                Detalle de tu consulta
              </p>
              <div style="padding:16px 18px;background-color:${COLOR.grisClaro};border-left:4px solid ${COLOR.verde};border-radius:8px;font-family:${FUENTE};font-size:14px;line-height:1.6;color:${COLOR.negro};white-space:pre-line;">${detalle}</div>
            </td>
          </tr>

          <!-- Servicio puerta a puerta -->
          <tr>
            <td style="padding:28px 32px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${COLOR.verdeOscuro};border-radius:12px;">
                <tr>
                  <td style="padding:20px 22px;font-family:${FUENTE};font-size:14px;line-height:1.6;color:#ffffff;">
                    <strong style="color:${COLOR.verdeClaro};">Servicio Puerta a Puerta</strong><br>
                    Retiramos y entregamos tus neumáticos en cualquier punto del país con nuestra flota propia.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contacto -->
          <tr>
            <td align="center" style="padding:32px 32px 8px;">
              <p style="margin:0 0 16px;font-family:${FUENTE};font-size:14px;line-height:1.6;color:${COLOR.gris};">
                ¿Necesitás hablar con nosotros antes?
              </p>
              <a href="${CONTACTO.telefonoHref}" style="display:inline-block;padding:12px 24px;background-color:${COLOR.verde};border-radius:10px;font-family:${FUENTE};font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">
                Llamanos al ${CONTACTO.telefono}
              </a>
            </td>
          </tr>

          <!-- Pie -->
          <tr>
            <td align="center" style="padding:24px 32px 32px;">
              <p style="margin:0;font-family:${FUENTE};font-size:12px;line-height:1.6;color:${COLOR.gris};">
                Guerrini Neumáticos S.A. · Planta de Reconstrucción<br>
                ${CONTACTO.direccion}<br>
                <a href="${CONTACTO.web}" style="color:${COLOR.verde};text-decoration:none;font-weight:700;">guerrinisa.com.ar</a>
              </p>
            </td>
          </tr>
        </table>

        <p style="margin:16px 0 0;font-family:${FUENTE};font-size:11px;line-height:1.5;color:#9ca3af;text-align:center;">
          Recibiste este correo porque completaste el formulario de cotización en nuestra web.
        </p>

      </td>
    </tr>
  </table>
</body>
</html>`;
}

/** Versión en texto plano, para clientes de correo que no muestran HTML */
function buildText(form: QuoteRequest): string {
    return [
        `¡Gracias, ${form.nombre}!`,
        '',
        'Recibimos tu solicitud de reconstrucción de neumáticos.',
        'Un asesor de nuestra planta se va a comunicar con vos a la brevedad.',
        '',
        `Nombre: ${form.nombre}`,
        `Correo: ${form.email}`,
        `Teléfono: ${form.telefono}`,
        `Provincia: ${form.provincia}`,
        `Fecha: ${fechaActual()}`,
        '',
        'Detalle de tu consulta:',
        form.detalle,
        '',
        `¿Necesitás hablar con nosotros antes? Llamanos al ${CONTACTO.telefono}.`,
        '',
        'Guerrini Neumáticos S.A. · Planta de Reconstrucción',
        CONTACTO.direccion,
    ].join('\n');
}