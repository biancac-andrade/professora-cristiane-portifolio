import { TestBed } from '@angular/core/testing';

import { ContentService } from '@app/core/data-access/sanity/service/content.service';
import { createContentServiceMock } from '@app/testing/mocks/content-service.mock';
import { SobreComponent } from './sobre.component';

describe('SobreComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SobreComponent],
      providers: [{ provide: ContentService, useValue: createContentServiceMock() }],
    }).compileComponents();
  });

  it('renders areas', () => {
    const fixture = TestBed.createComponent(SobreComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('metodologia');
  });
});