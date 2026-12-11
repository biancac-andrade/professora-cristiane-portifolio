import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { AppLocale } from '@app/core/i18n/models/app-locale';
import { CopyService } from '@app/core/i18n/services/copy.service';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { BrandLogoComponent } from '@app/shared/ui/brand-logo/brand-logo.component';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, BrandLogoComponent, CopyPipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly copy = inject(CopyService);
  readonly menuOpen = signal(false);

  readonly navItems = computed<NavItem[]>(() => [
    { label: this.copy.t('nav.about'), path: '/sobre' },
    { label: this.copy.t('nav.projects'), path: '/projetos' },
    { label: this.copy.t('nav.classes'), path: '/aulas' },
    { label: this.copy.t('nav.contact'), path: '/contato' },
  ]);

  setLocale(locale: AppLocale): void {
    this.copy.setLocale(locale);
    this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}