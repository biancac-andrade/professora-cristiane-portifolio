import { Component, inject, signal } from '@angular/core';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { CopyService } from '@app/core/i18n/services/copy.service';
import { PageIntroComponent } from '@app/shared/ui/page-intro/page-intro.component';

import { CONTACT_EMAIL, CONTACT_LINKEDIN_URL } from './contact.constants';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [PageIntroComponent, CopyPipe],
  templateUrl: './contato.component.html',
  styleUrl: './contato.component.scss',
})
export class ContatoComponent {
  private readonly copy = inject(CopyService);

  readonly email = CONTACT_EMAIL;
  readonly linkedinUrl = CONTACT_LINKEDIN_URL;
  readonly copiedField = signal<'email' | 'linkedin' | null>(null);

  copyLabel(): string {
    return this.copy.t('contact.copy');
  }

  copiedLabel(): string {
    return this.copy.t('contact.copied');
  }

  async copyToClipboard(field: 'email' | 'linkedin'): Promise<void> {
    const value = field === 'email' ? this.email : this.linkedinUrl;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      this.legacyCopy(value);
    }
    this.copiedField.set(field);
    window.setTimeout(() => {
      if (this.copiedField() === field) {
        this.copiedField.set(null);
      }
    }, 2000);
  }

  private legacyCopy(value: string): void {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}