export function PhotoPlaceholder({ label, className = '' }) {
  return (
    <div className={`photo-placeholder ${className}`.trim()} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export const PLACEHOLDER_LABELS = {
  rashmi: "Add Rashmi's Photo Here",
  wedding: 'Weddings',
  birthday: 'Birthdays',
  babyShower: 'Baby Showers',
  graduation: 'Graduation',
  centerpieces: 'Centerpieces',
  southAsian: 'South Asian',
  insta: 'Insta Photo',
};
