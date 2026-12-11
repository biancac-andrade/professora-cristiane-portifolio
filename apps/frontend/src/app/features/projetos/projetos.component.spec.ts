import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { createContentServiceMock } from '@app/testing/mocks/content-service.mock';
import { ProjetosComponent } from './projetos.component';

describe('ProjetosComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetosComponent],
      providers: [{ provide: ContentService, useValue: createContentServiceMock() }, provideRouter([])],
    }).compileComponents();
  });

  it('lists projects', () => {
    const fixture = TestBed.createComponent(ProjetosComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Jardim das Letras');
  });
});