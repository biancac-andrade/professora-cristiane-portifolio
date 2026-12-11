import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageIntroComponent } from './page-intro.component';

describe('PageIntroComponent', () => {
  let fixture: ComponentFixture<PageIntroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageIntroComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(PageIntroComponent);
    fixture.componentRef.setInput('title', 'Título');
    fixture.detectChanges();
  });

  it('renders title', () => {
    expect(fixture.nativeElement.textContent).toContain('Título');
  });

  it('supports eyebrow size and anchor', () => {
    fixture.componentRef.setInput('titleSize', 'eyebrow');
    fixture.componentRef.setInput('anchorId', 'secao');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#secao')).not.toBeNull();
  });
});