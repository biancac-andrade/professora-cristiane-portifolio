import { Injectable } from '@angular/core';
import type { SanityClient } from '@sanity/client';
import type { PedagogicalProject, RecordedClass, TeacherProfile } from '@portifolocris/shared';
import { catchError, from, map, Observable, of, shareReplay } from 'rxjs';

import { FALLBACK_CLASSES } from '../fallback/classes.fallback';
import { FALLBACK_PROJECTS } from '../fallback/projects.fallback';
import { FALLBACK_TEACHER_PROFILE } from '../fallback/teacher-profile.fallback';
import { mapClass, mapProfile, mapProject } from '../mapper/content.mapper';
import {
  CLASSES_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_QUERY,
  TEACHER_PROFILE_QUERY,
} from '../queries/sanity.queries';
import { createSanityClient, isSanityConfigured } from '../client/sanity.client';
import type { SanityClassDoc, SanityProfileDoc, SanityProjectDoc } from '../models/sanity.models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private clientInstance: SanityClient | null | undefined;
  private profileCache$?: Observable<TeacherProfile>;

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

  getTeacherProfile(): Observable<TeacherProfile> {
    if (!this.client) {
      return of(FALLBACK_TEACHER_PROFILE);
    }
    if (!this.profileCache$) {
      this.profileCache$ = from(
        this.client.fetch<SanityProfileDoc | null>(TEACHER_PROFILE_QUERY),
      ).pipe(
        map((doc) => (doc ? mapProfile(doc) : FALLBACK_TEACHER_PROFILE)),
        catchError(() => of(FALLBACK_TEACHER_PROFILE)),
        shareReplay({ bufferSize: 1, refCount: true }),
      );
    }
    return this.profileCache$;
  }
}