import { ClassDiscipline } from '@portifolocris/shared';

import { CopyService } from '@app/core/i18n/services/copy.service';

export function classDisciplineLabel(discipline: ClassDiscipline, copy: CopyService): string {
  return copy.t(`discipline.${discipline}`);
}