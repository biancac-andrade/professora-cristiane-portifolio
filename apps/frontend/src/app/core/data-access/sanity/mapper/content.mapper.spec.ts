import { setSanityImageUrlOverride } from '../image/sanity-image';
import { mapClass, mapProject } from './content.mapper';
import type { SanityClassDoc, SanityProjectDoc } from '../models/sanity.models';

describe('content.mapper', () => {
  afterEach(() => {
    setSanityImageUrlOverride(undefined);
  });

  const baseProject: SanityProjectDoc = {
    _id: 'p1',
    slug: 'projeto',
    title: 'Título',
    category: 'ciencias',
    ageRange: '8-10 anos',
    summary: 'Resumo',
    fullNarrative: 'Narrativa',
  };

  it('mapProject uses fallback image and defaults', () => {
    setSanityImageUrlOverride(() => null);
    const project = mapProject(baseProject);
    expect(project.imageUrl).toContain('unsplash');
    expect(project.gallery).toEqual([]);
    expect(project.bnccObjectives).toEqual([]);
  });

  it('mapProject maps gallery and optional fields', () => {
    setSanityImageUrlOverride(() => 'https://cdn.test/a.jpg');
    const project = mapProject({
      ...baseProject,
      bnccObjectives: ['obj'],
      materials: ['m'],
      outcomes: ['o'],
      gallery: [{ asset: { _ref: 'g1' } }],
      coverImage: { asset: { _ref: 'c1' } },
    });
    expect(project.imageUrl).toBe('https://cdn.test/a.jpg');
    expect(project.gallery).toEqual(['https://cdn.test/a.jpg']);
    expect(project.bnccObjectives).toEqual(['obj']);
  });

  const baseClass: SanityClassDoc = {
    _id: 'c1',
    slug: 'aula',
    title: 'Aula',
    discipline: 'didatica',
    examBoard: 'CNU',
    durationMinutes: 30,
    youtubeId: 'yt123',
    summary: 'Resumo',
  };

  it('mapClass uses youtube thumbnail and empty topics', () => {
    const lesson = mapClass(baseClass);
    expect(lesson.thumbnailUrl).toContain('yt123');
    expect(lesson.topics).toEqual([]);
    expect(lesson.supportMaterialUrl).toBeUndefined();
  });

  it('mapClass uses sanity thumbnail when available', () => {
    setSanityImageUrlOverride(() => 'https://thumb.test/a.jpg');
    const lesson = mapClass({ ...baseClass, thumbnail: { asset: { _ref: 't1' } } });
    expect(lesson.thumbnailUrl).toBe('https://thumb.test/a.jpg');
  });

  it('mapClass keeps file url without derived filename', () => {
    const lesson = mapClass({
      ...baseClass,
      supportMaterialFile: { url: 'https://file.bin' },
    });
    expect(lesson.supportMaterialUrl).toBe('https://file.bin');
    expect(lesson.supportMaterialFilename).toBeUndefined();
  });

  it('mapClass resolves file material and extension filename', () => {
    const lesson = mapClass({
      ...baseClass,
      topics: ['t1'],
      supportMaterialFile: { url: 'https://file.pdf', extension: 'pdf' },
    });
    expect(lesson.supportMaterialUrl).toBe('https://file.pdf');
    expect(lesson.supportMaterialFilename).toBe('material.pdf');
  });

  it('mapClass resolves external url and original filename', () => {
    const lesson = mapClass({
      ...baseClass,
      supportMaterialFile: { url: 'https://file.pdf', originalFilename: 'plano.pdf' },
    });
    expect(lesson.supportMaterialFilename).toBe('plano.pdf');
  });

  it('mapClass trims support material url', () => {
    const lesson = mapClass({
      ...baseClass,
      supportMaterialUrl: '  https://ext.dev/doc ',
    });
    expect(lesson.supportMaterialUrl).toBe('https://ext.dev/doc');
  });
});