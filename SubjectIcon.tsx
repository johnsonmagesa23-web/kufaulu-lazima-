import React from 'react';
import {
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Leaf,
  Monitor,
  Palette,
  Scale,
  Sprout,
  Wrench,
} from 'lucide-react';
import { Subject } from '../types/app';

interface SubjectIconProps {
  name: Subject['iconName'];
  className?: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'calculator':
      return <Calculator className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'atom':
      return <Atom className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'landmark':
      return <Landmark className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'languages':
      return <Languages className={className} />;
    case 'scale':
      return <Scale className={className} />;
    case 'briefcase':
      return <Briefcase className={className} />;
    case 'monitor':
      return <Monitor className={className} />;
    case 'sprout':
      return <Sprout className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    default:
      return <BookOpen className={className} />;
  }
};
