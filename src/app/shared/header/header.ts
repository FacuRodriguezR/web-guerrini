import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
}

/** Píxeles desde arriba en los que el header siempre se muestra */
const TOP_OFFSET = 80;
/** Movimiento mínimo de scroll para cambiar de estado (evita parpadeos) */
const SCROLL_DELTA = 8;

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    // sticky en el host (no en el <header>): si no, el sticky queda
    // limitado al alto del propio componente y no acompaña el scroll
    class: 'sticky top-0 z-50 block',
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Header {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly navItems: NavItem[] = [
    { label: 'Productos', path: '/productos' },
    { label: 'Reconstrucción', path: '/reconstruccion' },
    { label: 'Minorista', path: '/minorista' },
    { label: 'Mayorista', path: '/mayorista' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Contacto', path: '/contacto' },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  /** true mientras el usuario baja: el header se esconde */
  protected readonly hidden = signal(false);

  constructor() {
    // afterNextRender solo corre en el navegador → seguro para SSR
    afterNextRender(() => {
      const win = this.document.defaultView;
      if (!win) return;

      let lastY = win.scrollY;

      const onScroll = () => {
        const y = win.scrollY;
        this.scrolled.set(y > 16);

        // Cerca del tope o con el menú mobile abierto: siempre visible
        if (y < TOP_OFFSET || this.menuOpen()) {
          this.hidden.set(false);
          lastY = y;
          return;
        }

        const delta = y - lastY;
        if (Math.abs(delta) < SCROLL_DELTA) return;

        this.hidden.set(delta > 0); // baja → oculto · sube → visible
        lastY = y;
      };

      onScroll();
      win.addEventListener('scroll', onScroll, { passive: true });

      this.destroyRef.onDestroy(() => win.removeEventListener('scroll', onScroll));
    });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}