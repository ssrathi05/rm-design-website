function imageFromPath(path, mod) {
  const file = path.split('/').pop() ?? path;
  const base = file.replace(/\.[^.]+$/i, '').replace(/[-_]/g, ' ');
  return {
    src: mod.default,
    alt: `RM Designs event decor — ${base}`,
    filename: file,
  };
}

function collectImages(globModules) {
  return Object.entries(globModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, mod]) => imageFromPath(path, mod));
}

function findCoverImage(globModules, images) {
  const coverEntry = Object.entries(globModules).find(([path]) =>
    /cover/i.test(path.split('/').pop() ?? path),
  );

  if (coverEntry) {
    return imageFromPath(coverEntry[0], coverEntry[1]);
  }

  return images[0] ?? null;
}

const weddingImages = import.meta.glob('./assets/wedding/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});
const babyShowerImages = import.meta.glob('./assets/baby shower/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});
const centerpieceImages = import.meta.glob('./assets/centerpieces/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});
const graduationImages = import.meta.glob('./assets/graduation/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});
const birthdayImages = import.meta.glob('./assets/birthday/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});
const southAsianImages = import.meta.glob('./assets/south asain/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
});

function buildSection(id, title, globModules) {
  const images = collectImages(globModules);
  return {
    id,
    title,
    images,
    cover: findCoverImage(globModules, images),
  };
}

export const GALLERY_SECTIONS = [
  buildSection('weddings', 'Weddings', weddingImages),
  buildSection('baby-showers', 'Baby Showers', babyShowerImages),
  buildSection('centerpieces', 'Centerpieces', centerpieceImages),
  buildSection('graduation', 'Graduation', graduationImages),
  buildSection('birthdays', 'Birthdays', birthdayImages),
  buildSection('south-asian', 'South Asian', southAsianImages),
];

/** Hero background — centerpieces_1 from centerpieces folder */
export { default as heroBackgroundImage } from './assets/centerpieces/centerpieces_1.jpeg';
