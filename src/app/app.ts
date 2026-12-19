import { Component, inject, signal } from '@angular/core';
import { LanguageService } from './core/services/language.service';
import { ThemeService } from './core/services/theme.service';
import { ProductSpec } from './core/i18n/translations.types';
import { NavbarComponent } from './sections/navbar/navbar.component';
import { HeroComponent } from './sections/hero/hero.component';
import { ServicesComponent } from './sections/services/services.component';
import { ProductsComponent } from './sections/products/products.component';
import { PortfolioComponent } from './sections/portfolio/portfolio.component';
import { CtaComponent } from './sections/cta/cta.component';
import { ContactComponent } from './sections/contact/contact.component';
import { FooterComponent } from './sections/footer/footer.component';
import { ProductModalComponent } from './shared/components/product-modal.component';
import { SplashScreenComponent } from './shared/components/splash-screen.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    ServicesComponent,
    ProductsComponent,
    PortfolioComponent,
    CtaComponent,
    ContactComponent,
    FooterComponent,
    ProductModalComponent,
    SplashScreenComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly lang = inject(LanguageService);
  readonly theme = inject(ThemeService);

  readonly activeProduct = signal<ProductSpec | null>(null);
  readonly inquiryTopic = signal<string>('');

  onInquire(topic: string): void {
    this.inquiryTopic.set(topic);
  }
}
