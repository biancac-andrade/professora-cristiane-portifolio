import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('toggles mobile menu', () => {
    const fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;
    expect(component.menuOpen()).toBeFalse();
    component.toggleMenu();
    expect(component.menuOpen()).toBeTrue();
    component.closeMenu();
    expect(component.menuOpen()).toBeFalse();
  });

  it('sets locale and closes menu', () => {
    localStorage.removeItem('portifolio-locale');
    const fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;
    component.toggleMenu();
    component.setLocale('en');
    expect(component.copy.locale()).toBe('en');
    expect(component.menuOpen()).toBeFalse();
  });
});