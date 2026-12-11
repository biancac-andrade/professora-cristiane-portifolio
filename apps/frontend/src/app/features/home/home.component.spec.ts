import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CopyService } from '@app/core/i18n/services/copy.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    localStorage.removeItem('portifolio-locale');
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders profile', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Sumaré');
    expect(text).toContain('Brasil');
    expect(fixture.nativeElement.querySelector('.hero__logo')?.getAttribute('alt')).toContain(
      'Cristiane',
    );
    expect(fixture.nativeElement.querySelector('.hero__photo-img')?.getAttribute('src')).toContain(
      'hero-professora-cristiane',
    );
  });
});