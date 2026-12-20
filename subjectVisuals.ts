import { Subject } from '../types/app';

export interface SubjectVisualTheme {
  image?: string;
  imagePosition?: string;
  gradientClass: string;
  tintBg: string;
  borderAccent: string;
  iconBg: string;
  textAccent: string;
}

/**
 * Unique, realistic educational photographs mapped strictly 1-to-1 per subject.
 * Secondary subjects without a dedicated photo use clean editorial gradient + icon headers
 * so zero images are duplicated across cards and no cartoon illustrations are shown.
 */
const SUBJECT_PHOTOS: Record<string, { src: string; position: string }> = {
  physics: {
    src: '/src/assets/images/photo_physics_students_lab_1797716194932.jpg',
    position: 'object-top',
  },
  chemistry: {
    src: '/src/assets/images/photo_chemistry_students_lab_1797716193837.jpg',
    position: 'object-top',
  },
  biology: {
    src: '/src/assets/images/photo_biology_microscope_lab_1797716196037.jpg',
    position: 'object-top',
  },
  english: {
    src: '/src/assets/images/photo_library_reading_books_1797716195977.jpg',
    position: 'object-center',
  },
  ics: {
    src: '/src/assets/images/photo_students_computers_1797716194855.jpg',
    position: 'object-top',
  },
  geography: {
    src: '/src/assets/images/geography_tanzania_landscape_1797710000025.jpg',
    position: 'object-center',
  },
};

export function getSubjectVisual(subject: Subject): SubjectVisualTheme {
  const photo = SUBJECT_PHOTOS[subject.id];

  switch (subject.category) {
    case 'Sciences & Maths':
      return {
        image: photo?.src,
        imagePosition: photo?.position || 'object-center',
        gradientClass: 'from-blue-800 via-blue-700 to-sky-600',
        tintBg: 'bg-sky-50/70',
        borderAccent: 'hover:border-blue-400',
        iconBg: 'bg-blue-700',
        textAccent: 'text-blue-700',
      };
    case 'Languages':
      return {
        image: photo?.src,
        imagePosition: photo?.position || 'object-center',
        gradientClass: 'from-blue-900 via-blue-700 to-emerald-700',
        tintBg: 'bg-blue-50/70',
        borderAccent: 'hover:border-blue-400',
        iconBg: 'bg-blue-600',
        textAccent: 'text-blue-700',
      };
    case 'Humanities':
    case 'Core':
      return {
        image: photo?.src,
        imagePosition: photo?.position || 'object-center',
        gradientClass: 'from-emerald-800 via-emerald-700 to-sky-700',
        tintBg: 'bg-emerald-50/60',
        borderAccent: 'hover:border-emerald-400',
        iconBg: 'bg-emerald-600',
        textAccent: 'text-emerald-700',
      };
    default:
      return {
        image: photo?.src,
        imagePosition: photo?.position || 'object-center',
        gradientClass: 'from-slate-800 via-blue-800 to-sky-700',
        tintBg: 'bg-sky-50/60',
        borderAccent: 'hover:border-sky-400',
        iconBg: 'bg-sky-600',
        textAccent: 'text-sky-700',
      };
  }
}
