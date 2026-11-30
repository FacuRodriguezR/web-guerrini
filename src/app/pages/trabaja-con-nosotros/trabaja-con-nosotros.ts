import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHero } from '../../shared/page-hero/page-hero';

@Component({
  selector: 'app-trabaja-con-nosotros',
  imports: [PageHero],
  templateUrl: './trabaja-con-nosotros.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrabajaConNosotros {
  protected readonly guerriniLogo = '/assets/images/icons/logo-guerrini.svg';
  protected readonly autoshopLogo = '/assets/images/brand-guerrini/horizontal_positivo.png';

  // TODO: link real de la base de postulantes (el que usa el botón en la web actual)
  protected readonly applyUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSe8aLu7Gn8sucYR4Xm-6wL9gXBZqe_ZNuGDL-6Tlt-4RHnBfw/viewform';
}