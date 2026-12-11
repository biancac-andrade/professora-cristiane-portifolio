import { TestBed } from '@angular/core/testing';

import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  it('shows current year and brand', () => {
    const fixture = TestBed.createComponent(FooterComponent);
    fixture.detectChanges();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain(String(new Date().getFullYear()));
    expect(fixture.nativeElement.querySelector('.footer__brand')?.textContent).toContain('Cristiane');
  });
});