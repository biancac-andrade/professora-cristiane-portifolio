import { TestBed } from '@angular/core/testing';

import { SobreComponent } from './sobre.component';

describe('SobreComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SobreComponent],
    }).compileComponents();
  });

  it('renders areas', () => {
    const fixture = TestBed.createComponent(SobreComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('metodologia');
  });
});
