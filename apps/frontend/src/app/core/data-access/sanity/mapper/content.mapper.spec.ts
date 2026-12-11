import { setSanityImageUrlOverride } from '../image/sanity-image';
import { mapClass, mapProfile, mapProject } from './content.mapper';
import type { SanityClassDoc, SanityProfileDoc, SanityProjectDoc } from '../models/sanity.models';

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

  const baseProfile: SanityProfileDoc = {
    name: 'Nome',
    title: 'Título',
    tagline: 'Tag',
    philosophy: 'Texto',
  };

  it('mapProfile applies defaults', () => {
    setSanityImageUrlOverride(() => null);
    const profile = mapProfile(baseProfile);
    expect(profile.photoUrl).toContain('unsplash');
    expect(profile.areas).toEqual([]);
    expect(profile.timeline).toEqual([]);
    expect(profile.social.email).toBe('');
  });

  it('mapProfile maps nested fields', () => {
    setSanityImageUrlOverride(() => 'https://photo.jpg');
    const profile = mapProfile({
      ...baseProfile,
      photo: { asset: { _ref: 'p' } },
      areas: [{ key: 'a1', title: 'Área', description: 'Desc' }],
      timeline: [{ year: '2020', title: 'T', institution: 'I', description: 'D' }],
      social: { email: 'a@b.com', linkedin: 'https://li' },
    });
    expect(profile.photoUrl).toBe('https://photo.jpg');
    expect(profile.areas[0].icon).toBe('✦');
    expect(profile.social.email).toBe('a@b.com');
  });

  it('mapProfile maps optional social links', () => {
    setSanityImageUrlOverride(() => null);
    const profile = mapProfile({
      ...baseProfile,
      social: { email: '', instagram: '@prof', youtube: 'https://yt', whatsapp: '11999' },
    });
    expect(profile.social.instagram).toBe('@prof');
    expect(profile.social.youtube).toBe('https://yt');
    expect(profile.social.whatsapp).toBe('11999');
  });

  it('mapProfile uses custom area icon when provided', () => {
    setSanityImageUrlOverride(() => null);
    const profile = mapProfile({
      ...baseProfile,
      areas: [{ key: 'a1', icon: '⭐️', title: 'Área', description: 'Desc' }],
    });
    expect(profile.areas[0].icon).toBe('⭐️');
  });
});