import { GALLERY_SECTIONS } from '../galleryData';

export function allGalleryImages() {
  return GALLERY_SECTIONS.flatMap((section) => section.images);
}

export function sectionCover(sectionId) {
  const section = GALLERY_SECTIONS.find((s) => s.id === sectionId);
  return section?.cover ?? section?.images[0] ?? null;
}