import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { ORGANIZATION_JSON_LD, RouteSeo, SITE } from './seo.config';

/**
 * Se ejecuta en cada navegación (en el servidor con SSR y en el navegador)
 * y actualiza título, description, Open Graph, Twitter, canonical, robots
 * y los datos estructurados según el `title` y `data.seo` de cada ruta.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
    private readonly title = inject(Title);
    private readonly meta = inject(Meta);
    private readonly document = inject(DOCUMENT);

    override updateTitle(snapshot: RouterStateSnapshot): void {
        const pageTitle = this.buildTitle(snapshot);
        const fullTitle = pageTitle ? `${pageTitle} | ${SITE.name}` : SITE.defaultTitle;
        const seo = this.findSeo(snapshot.root);

        const description = seo.description ?? SITE.defaultDescription;
        const path = snapshot.url.split(/[?#]/)[0];
        const url = SITE.url + (path === '/' ? '' : path);
        const image = SITE.url + (seo.image ?? SITE.defaultImage);

        this.title.setTitle(fullTitle);

        this.setName('description', description);
        this.setName('robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');

        this.setProperty('og:type', 'website');
        this.setProperty('og:site_name', SITE.name);
        this.setProperty('og:locale', SITE.locale);
        this.setProperty('og:title', fullTitle);
        this.setProperty('og:description', description);
        this.setProperty('og:url', url);
        this.setProperty('og:image', image);

        this.setName('twitter:card', 'summary_large_image');
        this.setName('twitter:title', fullTitle);
        this.setName('twitter:description', description);
        this.setName('twitter:image', image);

        this.setCanonical(url);
        this.setJsonLd('ld-organization', ORGANIZATION_JSON_LD);
    }

    /** Toma `data.seo` de la ruta más profunda activa */
    private findSeo(route: ActivatedRouteSnapshot): RouteSeo {
        let current = route;
        while (current.firstChild) current = current.firstChild;
        return (current.data['seo'] as RouteSeo | undefined) ?? {};
    }

    private setName(name: string, content: string): void {
        this.meta.updateTag({ name, content });
    }

    private setProperty(property: string, content: string): void {
        this.meta.updateTag({ property, content });
    }

    private setCanonical(url: string): void {
        let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!link) {
            link = this.document.createElement('link');
            link.setAttribute('rel', 'canonical');
            this.document.head.appendChild(link);
        }
        link.setAttribute('href', url);
    }

    /** Inserta (una sola vez) un bloque JSON-LD en el <head> */
    private setJsonLd(id: string, data: object): void {
        let script = this.document.getElementById(id);
        if (!script) {
            script = this.document.createElement('script');
            script.id = id;
            script.setAttribute('type', 'application/ld+json');
            this.document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(data);
    }
}