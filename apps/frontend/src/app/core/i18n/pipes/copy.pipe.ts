import { Pipe, PipeTransform, inject } from '@angular/core';

import { CopyService } from '../services/copy.service';

@Pipe({
  name: 'copy',
  standalone: true,
  pure: false,
})
export class CopyPipe implements PipeTransform {
  private readonly copy = inject(CopyService);

  transform(path: string, params?: Record<string, string>): string {
    this.copy.locale();
    return this.copy.t(path, params);
  }
}