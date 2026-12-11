import type { AgeRange, PedagogicalProject, RecordedClass } from '@portifolocris/shared';

import { sanityImageUrl } from '../image/sanity-image';
import type { SanityClassDoc, SanityProjectDoc } from '../models/sanity.models';

const FALLBACK_PROJECT_IMAGE =
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80';

function youtubeThumbnail(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function mapProject(doc: SanityProjectDoc): PedagogicalProject {
  const imageUrl = sanityImageUrl(doc.coverImage) ?? FALLBACK_PROJECT_IMAGE;
  const gallery =
    doc.gallery
      ?.map((item) => sanityImageUrl(item))
      .filter((url): url is string => Boolean(url)) ?? [];

  return {
    id: doc._id,
    slug: doc.slug,
    title: doc.title,
    category: doc.category,
    ageRange: doc.ageRange as AgeRange,
    summary: doc.summary,
    bnccObjectives: doc.bnccObjectives ?? [],
    materials: doc.materials ?? [],
    imageUrl,
    gallery,
    fullNarrative: doc.fullNarrative,
    outcomes: doc.outcomes ?? [],
  };
}

function resolveSupportMaterial(doc: SanityClassDoc): {
  url?: string;
  filename?: string;
} {
  const file = doc.supportMaterialFile;
  if (file?.url) {
    return {
      url: file.url,
      filename: file.originalFilename ?? (file.extension ? `material.${file.extension}` : undefined),
    };
  }
  if (doc.supportMaterialUrl?.trim()) {
    return { url: doc.supportMaterialUrl.trim() };
  }
  return {};
}

export function mapClass(doc: SanityClassDoc): RecordedClass {
  const thumbnailUrl =
    sanityImageUrl(doc.thumbnail, 640) ?? youtubeThumbnail(doc.youtubeId);
  const material = resolveSupportMaterial(doc);

  return {
    id: doc._id,
    slug: doc.slug,
    title: doc.title,
    discipline: doc.discipline,
    examBoard: doc.examBoard,
    durationMinutes: doc.durationMinutes,
    youtubeId: doc.youtubeId,
    summary: doc.summary,
    topics: doc.topics ?? [],
    supportMaterialUrl: material.url,
    supportMaterialFilename: material.filename,
    thumbnailUrl,
  };
}