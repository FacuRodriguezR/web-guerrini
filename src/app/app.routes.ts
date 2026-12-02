import { Routes } from '@angular/router';
import { RouteSeo } from './seo/seo.config';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Reconstruccion } from './pages/reconstruccion/reconstruccion';
import { Minorista } from './pages/minorista/minorista';
import { Mayorista } from './pages/mayorista/mayorista';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';
import { TrabajaConNosotros } from './pages/trabaja-con-nosotros/trabaja-con-nosotros';

const seo = (data: RouteSeo) => ({ seo: data });

export const routes: Routes = [
    {
        path: '',
        component: Home,
        // Sin title: la home usa el título por defecto (SITE.defaultTitle)
        data: seo({
            description:
                'Más de 60 años importando y distribuyendo neumáticos en Argentina. Importadores exclusivos de Kumho, Triangle, Firemax, Zetum, Doublestar, Marshal, Kpatos, Speedway y Diamondback.',
        }),
    },
    {
        path: 'productos',
        component: Products,
        title: 'Neumáticos Kumho, Triangle, Firemax y más',
        data: seo({
            description:
                'Importadores exclusivos y distribuidores en toda la Argentina de Kumho, Triangle, Firemax, Zetum, Doublestar, Marshal, Kpatos, Speedways y Diamondback. Marcas de equipamiento original.',
        }),
    },
    {
        path: 'reconstruccion',
        component: Reconstruccion,
        title: 'Reconstrucción de neumáticos',
        data: seo({
            description:
                'Planta propia de reconstrucción de neumáticos en Mendoza: más de 1500 neumáticos por mes, taller homologado por Kumho, Fate y Goodyear, y retiro puerta a puerta en todo el país.',
        }),
    },
    {
        path: 'minorista',
        component: Minorista,
        title: 'Red AutoShop · Neumáticos y servicios',
        data: seo({
            description:
                'Red AutoShop: neumáticos, alineación y balanceo, cambio de aceite, frenos y mantenimiento en Mendoza, Neuquén y Buenos Aires. Sala de espera VIP y programa corporativo.',
        }),
    },
    {
        path: 'mayorista',
        component: Mayorista,
        title: 'Venta mayorista de neumáticos',
        data: seo({
            description:
                'Venta mayorista de neumáticos con 3 centros de distribución en Buenos Aires, Neuquén y Mendoza. Atención preferencial para revendedores y empresas de transporte.',
        }),
    },
    {
        path: 'nosotros',
        component: Nosotros,
        title: 'Sobre nosotros',
        data: seo({
            description:
                'Desde 1964 impulsando el camino de los argentinos. Conocé la historia de Guerrini Neumáticos S.A., sus centros de distribución, su planta de reconstrucción y la Red AutoShop.',
        }),
    },
    // El footer enlaza a /nuestra-empresa: redirige a la misma página (una sola URL para Google)
    { path: 'nuestra-empresa', redirectTo: 'nosotros', pathMatch: 'full' },
    {
        path: 'contacto',
        component: Contacto,
        title: 'Contacto',
        data: seo({
            description:
                'Comunicate con la Unidad Mayorista de Guerrini Neumáticos: (0261) 405-3000 opción 2 o ventas@guerrinisa.com.ar.',
        }),
    },
    {
        path: 'trabaja-con-nosotros',
        component: TrabajaConNosotros,
        title: 'Trabajá con nosotros',
        data: seo({
            description:
                'Sumate a Guerrini Neumáticos y Red AutoShop. Subí tu CV a nuestra base de postulantes y te contactamos cuando tu perfil se ajuste a una oportunidad.',
        }),
    },
    { path: '**', redirectTo: '' },
];