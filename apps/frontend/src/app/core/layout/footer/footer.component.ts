import { Component, inject } from '@angular/core';

import { CopyService } from '@app/core/i18n/services/copy.service';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CopyPipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly copy = inject(CopyService);
  readonly year = new Date().getFullYear();
  readonly yearIso = String(this.year);
}