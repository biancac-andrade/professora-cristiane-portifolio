import { Injectable, signal } from '@angular/core';

import en from '../../../../assets/copy/en.json';
import pt from '../../../../assets/copy/pt.json';

import type { AppLocale } from '../models/app-locale';

export type { AppLocale };

type CopyTree = Record<string, unknown>;

const STORAGE_KEY = 'portifolio-locale';

const COPY_BY_LOCALE: Record<AppLocale, CopyTree> = { pt, en };

@Injectable({ providedIn: 'root' })
export class CopyService {
  readonly locale = signal<AppLocale>(CopyService.readStoredLocale());

  constructor() {
    this.applyDocumentLang(this.locale());
  }

  setLocale(locale: AppLocale): void {
    this.locale.set(locale);
    localStorage.setItem(STORAGE_KEY, locale);
    this.applyDocumentLang(locale);
  }

  t(path: string, params?: Record<string, string>): string {
    const root = COPY_BY_LOCALE[this.locale()];
    const value = CopyService.resolvePath(root, path);
    const text = typeof value === 'string' ? value : path;
    if (!params) {
      return text;
    }
    return Object.entries(params).reduce(
      (result, [key, replacement]) => result.replaceAll(`{{${key}}}`, replacement),
      text,
    );
  }

  private applyDocumentLang(locale: AppLocale): void {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }

  private static readStoredLocale(): AppLocale {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'pt') {
      return stored;
    }
    return 'pt';
  }

  private static resolvePath(tree: CopyTree, path: string): unknown {
    return path.split('.').reduce<unknown>((node, segment) => {
      if (node && typeof node === 'object' && segment in node) {
        return (node as CopyTree)[segment];
      }
      return undefined;
    }, tree);
  }
}