import { Injectable } from '@angular/core';
import type { SanityClient } from '@sanity/client';
import type { PedagogicalProject, RecordedClass } from '@portifolocris/shared';
import { catchError, from, map, Observable, of } from 'rxjs';

import { FALLBACK_CLASSES } from '../fallback/classes.fallback';
import { FALLBACK_PROJECTS } from '../fallback/projects.fallback';
import { mapClass, mapProject } from '../mapper/content.mapper';
import { CLASSES_QUERY, PROJECT_BY_SLUG_QUERY, PROJECTS_QUERY } from '../queries/sanity.queries';
import { createSanityClient, isSanityConfigured } from '../client/sanity.client';
import type { SanityClassDoc, SanityProjectDoc } from '../models/sanity.models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private clientInstance: SanityClient | null | undefined;

  private get client(): SanityClient | null {
    if (this.clientInstance === undefined) {
      this.clientInstance = isSanityConfigured() ? createSanityClient() : null;
    }
    return this.clientInstance;
  }

  listProjects(): Observable<PedagogicalProject[]> {
    if (!this.client) {
      return of(FALLBACK_PROJECTS);
    }
    return from(this.client.fetch<SanityProjectDoc[]>(PROJECTS_QUERY)).pipe(
      map((docs) => docs.map(mapProject)),
      catchError(() => of(FALLBACK_PROJECTS)),
    );
  }

  getProjectBySlug(slug: string | null): Observable<PedagogicalProject | null> {
    if (!slug) {
      return of(null);
    }
    if (!this.client) {
      return of(FALLBACK_PROJECTS.find((project) => project.slug === slug) ?? null);
    }
    return from(this.client.fetch<SanityProjectDoc | null>(PROJECT_BY_SLUG_QUERY, { slug })).pipe(
      map((doc) => (doc ? mapProject(doc) : null)),
      catchError(() => of(FALLBACK_PROJECTS.find((project) => project.slug === slug) ?? null)),
    );
  }

  listClasses(): Observable<RecordedClass[]> {
    if (!this.client) {
      return of(FALLBACK_CLASSES);
    }
    return from(this.client.fetch<SanityClassDoc[]>(CLASSES_QUERY)).pipe(
      map((docs) => docs.map(mapClass)),
      catchError(() => of(FALLBACK_CLASSES)),
    );
  }
}