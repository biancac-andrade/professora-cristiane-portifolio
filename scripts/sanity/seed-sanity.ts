import { createClient } from '@sanity/client';

import { FALLBACK_CLASSES } from '../../apps/frontend/src/app/core/data-access/sanity/fallback/classes.fallback';
import { FALLBACK_PROJECTS } from '../../apps/frontend/src/app/core/data-access/sanity/fallback/projects.fallback';
import { FALLBACK_TEACHER_PROFILE } from '../../apps/frontend/src/app/core/data-access/sanity/fallback/teacher-profile.fallback';

const projectId = (process.env.SANITY_STUDIO_PROJECT_ID ?? process.env.SANITY_PROJECT_ID)?.trim();
const dataset = (process.env.SANITY_STUDIO_DATASET ?? 'production').trim();
const token = process.env.SANITY_WRITE_TOKEN?.trim();
const apiVersion = '2025-02-06';

if (!projectId || !token) {
  console.error(
    'Defina SANITY_STUDIO_PROJECT_ID e SANITY_WRITE_TOKEN em .env na raiz do monorepo, depois rode npm run seed:sanity.',
  );
  process.exit(1);
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });

async function uploadImageFromUrl(url: string, optional = false) {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: 'image/*,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0 (compatible; portifolocris-seed/1.0)',
      },
      redirect: 'follow',
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    return await client.assets.upload('image', buffer, {
      filename: url.split('/').pop()?.split('?')[0] ?? 'image.jpg',
    });
  } catch (error) {
    if (optional) {
      console.warn(`  Imagem ignorada (${url}):`, error instanceof Error ? error.message : error);
      return null;
    }
    throw new Error(`Falha ao baixar imagem: ${url}`, { cause: error });
  }
}

async function uploadGallery(urls: string[]) {
  const assets = [];
  for (const url of urls) {
    const asset = await uploadImageFromUrl(url, true);
    if (asset) {
      assets.push(asset);
    }
  }
  return assets;
}

async function uploadCover(slug: string, primaryUrl: string, galleryUrls: string[]) {
  for (const url of [primaryUrl, ...galleryUrls]) {
    const asset = await uploadImageFromUrl(url, true);
    if (asset) {
      return asset;
    }
  }
  const placeholder = `https://picsum.photos/seed/${encodeURIComponent(slug)}/900/600`;
  const fallback = await uploadImageFromUrl(placeholder, true);
  if (fallback) {
    console.warn(`  Capa substituída por placeholder (${slug})`);
    return fallback;
  }
  throw new Error(`Não foi possível enviar imagem de capa para "${slug}".`);
}

async function seedProfile() {
  const photoAsset = await uploadImageFromUrl(FALLBACK_TEACHER_PROFILE.photoUrl);
  if (!photoAsset) {
    throw new Error('Não foi possível enviar a foto do perfil.');
  }
  await client.createOrReplace({
    _id: 'teacherProfile',
    _type: 'teacherProfile',
    name: FALLBACK_TEACHER_PROFILE.name,
    title: FALLBACK_TEACHER_PROFILE.title,
    tagline: FALLBACK_TEACHER_PROFILE.tagline,
    philosophy: FALLBACK_TEACHER_PROFILE.philosophy,
    photo: {
      _type: 'image',
      asset: { _type: 'reference', _ref: photoAsset._id },
    },
    areas: FALLBACK_TEACHER_PROFILE.areas.map((area) => ({
      _key: area.id,
      key: area.id,
      icon: area.icon,
      title: area.title,
      description: area.description,
    })),
    timeline: FALLBACK_TEACHER_PROFILE.timeline.map((entry, index) => ({
      _key: `t-${index}`,
      ...entry,
    })),
    social: FALLBACK_TEACHER_PROFILE.social,
  });
}

async function seedProjects() {
  for (const project of FALLBACK_PROJECTS) {
    console.log(`  → ${project.slug}`);
    const galleryAssets = await uploadGallery(project.gallery);
    const cover = await uploadCover(project.slug, project.imageUrl, project.gallery);

    await client.createOrReplace({
      _id: `project-${project.slug}`,
      _type: 'pedagogicalProject',
      title: project.title,
      slug: { _type: 'slug', current: project.slug },
      category: project.category,
      ageRange: project.ageRange,
      summary: project.summary,
      fullNarrative: project.fullNarrative,
      bnccObjectives: project.bnccObjectives,
      materials: project.materials,
      outcomes: project.outcomes,
      coverImage: {
        _type: 'image',
        asset: { _type: 'reference', _ref: cover._id },
      },
      gallery: galleryAssets.map((asset) => ({
        _key: asset._id,
        _type: 'image',
        asset: { _type: 'reference', _ref: asset._id },
      })),
    });
  }
}

async function seedClasses() {
  for (const lesson of FALLBACK_CLASSES) {
    await client.createOrReplace({
      _id: `class-${lesson.slug}`,
      _type: 'recordedClass',
      title: lesson.title,
      slug: { _type: 'slug', current: lesson.slug },
      discipline: lesson.discipline,
      examBoard: lesson.examBoard,
      durationMinutes: lesson.durationMinutes,
      youtubeId: lesson.youtubeId,
      summary: lesson.summary,
      topics: lesson.topics,
      ...(lesson.supportMaterialUrl?.startsWith('http')
        ? { supportMaterialUrl: lesson.supportMaterialUrl }
        : {}),
    });
  }
}

async function main() {
  console.log('Importando perfil…');
  await seedProfile();
  console.log('Importando projetos…');
  await seedProjects();
  console.log('Importando videoaulas…');
  await seedClasses();
  console.log('Seed concluído.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});