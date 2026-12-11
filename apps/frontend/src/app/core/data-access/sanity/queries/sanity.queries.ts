export const PROJECTS_QUERY = `*[_type == "pedagogicalProject"] | order(title asc) {
  _id,
  title,
  "slug": slug.current,
  category,
  ageRange,
  summary,
  fullNarrative,
  bnccObjectives,
  materials,
  outcomes,
  coverImage,
  gallery
}`;

export const PROJECT_BY_SLUG_QUERY = `*[_type == "pedagogicalProject" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  ageRange,
  summary,
  fullNarrative,
  bnccObjectives,
  materials,
  outcomes,
  coverImage,
  gallery
}`;

export const CLASSES_QUERY = `*[_type == "recordedClass"] | order(title asc) {
  _id,
  title,
  "slug": slug.current,
  discipline,
  examBoard,
  durationMinutes,
  youtubeId,
  summary,
  topics,
  supportMaterialUrl,
  "supportMaterialFile": supportMaterial.asset->{ url, originalFilename, extension },
  thumbnail
}`;

export const TEACHER_PROFILE_QUERY = `*[_type == "teacherProfile"][0] {
  name,
  title,
  tagline,
  philosophy,
  photo,
  areas,
  timeline,
  social
}`;