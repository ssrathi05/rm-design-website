export function allGalleryImages(sections) {
  return sections.flatMap((section) => section.images);
}

export function sectionCover(sections, sectionId) {
  const section = sections.find((s) => s.id === sectionId);
  return section?.cover ?? section?.images[0] ?? null;
}
