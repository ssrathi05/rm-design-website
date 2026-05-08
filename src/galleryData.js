function collectImages(globModules) {
  return Object.entries(globModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, mod]) => {
      const file = path.split('/').pop() ?? path;
      const base = file.replace(/\.[^.]+$/i, '').replace(/[-_]/g, ' ');
      return {
        src: mod.default,
        alt: `RM Designs event decor — ${base}`,
      };
    });
}

const babyShowerImages = import.meta.glob('./assets/baby shower/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const birthdayImages = import.meta.glob('./assets/birthday/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const weddingImages = import.meta.glob('./assets/wedding/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const graduationImages = import.meta.glob('./assets/graduation/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const southAsianImages = import.meta.glob('./assets/south asain/*.{jpg,jpeg,png,webp}', {
  eager: true,
});
const anniversaryImages = import.meta.glob('./assets/anniversarry/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

export const GALLERY_SECTIONS = [
  {
    id: 'baby-showers',
    title: 'Baby Showers',
    images: collectImages(babyShowerImages),
  },
  {
    id: 'birthdays',
    title: 'Birthdays',
    images: collectImages(birthdayImages),
  },
  {
    id: 'weddings',
    title: 'Weddings',
    images: collectImages(weddingImages),
  },
  {
    id: 'graduation',
    title: 'Graduation',
    images: collectImages(graduationImages),
  },
  {
    id: 'south-asian-events',
    title: 'South Asian Events',
    images: collectImages(southAsianImages),
  },
  {
    id: 'anniversaries',
    title: 'Anniversaries',
    images: collectImages(anniversaryImages),
  },
];
