import { ProjectCategory } from '@portifolocris/shared';

import { CopyService } from '@app/core/i18n/services/copy.service';

export function projectCategoryLabel(
  category: Exclude<ProjectCategory, 'todos'>,
  copy: CopyService,
): string {
  return copy.t(`category.${category}`);
}