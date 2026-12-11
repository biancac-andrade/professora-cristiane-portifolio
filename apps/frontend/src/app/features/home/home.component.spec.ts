import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { createContentServiceMock } from '@app/testing/mocks/content-service.mock';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [{ provide: ContentService, useValue: createContentServiceMock() }, provideRouter([])],
    }).compileComponents();
  });

  it('renders profile', () => {
    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Sumaré');
    expect(fixture.nativeElement.querySelector('.hero__logo')?.getAttribute('alt')).toContain(
      'Cristiane',
    );
  });
});