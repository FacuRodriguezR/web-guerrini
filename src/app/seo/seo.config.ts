/**
 * Configuración general de SEO del sitio.
 * TODO: confirmar el dominio definitivo en SITE.url (sin barra al final).
 */
export const SITE = {
    url: 'https://www.guerrinisa.com.ar',
    name: 'Guerrini Neumáticos',
    defaultTitle: 'Guerrini Neumáticos | Importación y distribución de neumáticos en Argentina',
    defaultDescription:
        'Más de 60 años importando y distribuyendo neumáticos en Argentina. Importadores exclusivos de Kumho, Triangle, Firemax y más, con planta de reconstrucción propia y Red AutoShop.',
    /** Imagen para compartir en redes (1200x630, ruta pública) */
    defaultImage: '/assets/images/og/guerrini-og.jpg',
    locale: 'es_AR',
} as const;

/** Datos que cada ruta puede definir en `data: { seo: ... }` */
export interface RouteSeo {
    description?: string;
    /** Imagen propia para compartir (ruta pública, ej. /assets/images/og/reconstruccion.jpg) */
    image?: string;
    /** true para páginas que no deben aparecer en Google */
    noindex?: boolean;
}

const sucursal = (
    name: string,
    telephone: string,
    streetAddress: string,
    addressLocality: string,
    addressRegion: string,
) => ({
    '@type': 'TireShop',
    name,
    telephone,
    address: {
        '@type': 'PostalAddress',
        streetAddress,
        addressLocality,
        addressRegion,
        addressCountry: 'AR',
    },
});

/** Datos estructurados (schema.org) de la empresa y sus sucursales */
export const ORGANIZATION_JSON_LD = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Guerrini Neumáticos S.A.',
    url: SITE.url,
    logo: `${SITE.url}/assets/images/icons/logo.png`,
    foundingDate: '1964',
    email: 'ventas@guerrinisa.com.ar',
    telephone: '+54 261 405-3000',
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle Diamante 370',
        addressLocality: 'Godoy Cruz',
        addressRegion: 'Mendoza',
        addressCountry: 'AR',
    },
    // TODO: completar con las URLs reales de redes (las mismas del footer)
    sameAs: [] as string[],
    department: [
        sucursal('Guerrini Neumáticos · Casa Central y Planta de Reconstrucción', '+54 261 405-3000', 'Calle Diamante 370', 'Godoy Cruz', 'Mendoza'),
        sucursal('Guerrini Neumáticos · Zona Buenos Aires', '+54 11 4016-3000', 'Av. Amancio Alcorta 2138', 'Ciudad Autónoma de Buenos Aires', 'Buenos Aires'),
        sucursal('Guerrini Neumáticos · Zona Sur', '+54 299 440-2682', 'Perticone 1137', 'Neuquén', 'Neuquén'),
    ],
};