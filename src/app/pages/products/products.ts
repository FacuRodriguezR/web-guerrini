import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PageHero } from '../../shared/page-hero/page-hero';

interface ExclusiveBrand {
  name: string;
  logo: string;
}

@Component({
  selector: 'app-products',
  imports: [NgOptimizedImage, PageHero],
  templateUrl: './products.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Products {
  private readonly imagesPath = '/assets/images';

  private readonly brandsPath = `${this.imagesPath}/brand-guerrini`;

  protected readonly exclusiveBrands: ExclusiveBrand[] = [
    { name: 'Kumho Tire', logo: `${this.brandsPath}/G_kumho_2024.png` },
    { name: 'Triangle Tire', logo: `${this.brandsPath}/Marcas_Triangle.png` },
    { name: 'Firemax Tire', logo: `${this.brandsPath}/Marcas_Firemax.png` },
    { name: 'Zetum Tire', logo: `${this.brandsPath}/Zetum.png` },
    { name: 'Doublestar', logo: `${this.brandsPath}/doublestar-2.png` },
    { name: 'Marshal', logo: `${this.brandsPath}/Logo_Marshal.png` },
    { name: 'Kpatos', logo: `${this.brandsPath}/kpatos.png` },
    { name: 'Speedways Tyres', logo: `${this.brandsPath}/speedways.png` },
    { name: 'Diamondback', logo: `${this.brandsPath}/diamondback.png` },
  ];

  // Imagen única con los logos de las automotrices (ajustá el nombre del archivo)
  protected readonly oemImage = `${this.imagesPath}/others/logos_marcas_equipamiento_original.png`;
}