import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CopyPipe } from '@app/core/i18n/pipes/copy.pipe';
import { CopyService } from '@app/core/i18n/services/copy.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CopyPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly copy = inject(CopyService);

  readonly heroRole = computed(() => this.copy.t('home.role'));

  readonly heroLead = computed(() => this.copy.t('home.lead'));
}