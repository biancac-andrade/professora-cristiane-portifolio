import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly mainScroll = viewChild<ElementRef<HTMLElement>>('mainScroll');

  ngAfterViewInit(): void {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.queueScrollToFragment());

    this.queueScrollToFragment();
  }

  private queueScrollToFragment(): void {
    const fragment = this.router.parseUrl(this.router.url).fragment;
    if (!fragment) {
      return;
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => this.scrollToFragment(fragment));
    });
  }

  private scrollToFragment(fragment: string): void {
    const main = this.mainScroll()?.nativeElement;
    const target = document.getElementById(fragment);
    if (!main || !target) {
      return;
    }

    const mainRect = main.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const offset = 8;
    main.scrollTo({
      top: main.scrollTop + (targetRect.top - mainRect.top) - offset,
      behavior: 'smooth',
    });
  }
}