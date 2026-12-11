import { fakeAsync, TestBed, tick } from '@angular/core/testing';

import { ContatoComponent } from './contato.component';
import { CONTACT_EMAIL, CONTACT_LINKEDIN_URL } from './contact.constants';

describe('ContatoComponent', () => {
  beforeEach(async () => {
    localStorage.removeItem('portifolio-locale');
    await TestBed.configureTestingModule({
      imports: [ContatoComponent],
    }).compileComponents();
  });

  it('shows email and linkedin fields', () => {
    const fixture = TestBed.createComponent(ContatoComponent);
    fixture.detectChanges();
    const inputs = fixture.nativeElement.querySelectorAll('.contact__field') as NodeListOf<HTMLInputElement>;
    expect(inputs.length).toBe(2);
    expect(inputs[0].value).toBe(CONTACT_EMAIL);
    expect(inputs[1].value).toBe(CONTACT_LINKEDIN_URL);
  });

  it('exposes copy labels from i18n', () => {
    const fixture = TestBed.createComponent(ContatoComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component.copyLabel()).toContain('Copiar');
    component.copiedField.set('email');
    expect(component.copiedLabel()).toContain('Copiado');
  });

  it('copies email to clipboard', async () => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContatoComponent);
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('.contact__copy');
    buttons[0].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(CONTACT_EMAIL);
  });

  it('copies linkedin url to clipboard', async () => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContatoComponent);
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll('.contact__copy');
    buttons[1].click();
    await fixture.whenStable();

    expect(writeText).toHaveBeenCalledWith(CONTACT_LINKEDIN_URL);
  });

  it('falls back to execCommand when clipboard api fails', async () => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.reject(new Error('denied')));
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    const execCommand = spyOn(document, 'execCommand').and.returnValue(true);

    const fixture = TestBed.createComponent(ContatoComponent);
    const component = fixture.componentInstance;
    await component.copyToClipboard('linkedin');

    expect(execCommand).toHaveBeenCalledWith('copy');
  });

  it('clears copied state after timeout', fakeAsync(() => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContatoComponent);
    const component = fixture.componentInstance;
    void component.copyToClipboard('email');
    tick();
    expect(component.copiedField()).toBe('email');
    tick(2000);
    expect(component.copiedField()).toBeNull();
  }));

  it('does not clear copied state when a newer field was copied', fakeAsync(() => {
    const writeText = jasmine.createSpy('writeText').and.returnValue(Promise.resolve());
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(ContatoComponent);
    const component = fixture.componentInstance;
    void component.copyToClipboard('email');
    tick();
    component.copiedField.set('linkedin');
    tick(2000);
    expect(component.copiedField()).toBe('linkedin');
  }));
});