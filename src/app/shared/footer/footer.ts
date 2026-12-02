import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface LinkFooter {
  label: string;
  ruta: string;
}

interface RedSocial {
  nombre: 'linkedin' | 'instagram' | 'whatsapp';
  label: string;
  url: string;
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  // Ajustá las rutas a las de tu app
  readonly links: LinkFooter[] = [
    { label: 'Productos', ruta: '/productos' },
    { label: 'Reconstrucción', ruta: '/reconstruccion' },
    { label: 'Minorista', ruta: '/minorista' },
    { label: 'Mayorista', ruta: '/mayorista' },
    { label: 'Nuestra empresa', ruta: '/nuestra-empresa' },
    { label: 'Contacto', ruta: '/contacto' },
    { label: 'Trabajá con nosotros', ruta: '/trabaja-con-nosotros' },
    { label: 'Nuevos clientes', ruta: 'https://redautoshop.com.ar/expo' },
  ];

  // Completá con las URLs reales
  readonly redes: RedSocial[] = [
    { nombre: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/guerrini-administrador-3a35bb219/' },
    { nombre: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
    { nombre: 'whatsapp', label: 'WhatsApp', url: 'https://wa.me/' },
  ];

  readonly anio = new Date().getFullYear();

  /** true si la ruta es una URL externa (https://...) en vez de una ruta de la app */
  protected isExternal(ruta: string): boolean {
    return ruta.startsWith('http');
  }
}