import React from 'react';
import {
  Compass,
  Users,
  GraduationCap,
  Briefcase,
  Clock,
  Plane,
  Languages,
} from 'lucide-react';
import { ServiceIconKey } from '../../types';

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ iconKey, className = 'w-6 h-6' }) => {
  switch (iconKey) {
    case 'compass':
      return <Compass className={className} strokeWidth={1.75} />;
    case 'users':
      return <Users className={className} strokeWidth={1.75} />;
    case 'graduation-cap':
      return <GraduationCap className={className} strokeWidth={1.75} />;
    case 'briefcase':
      return <Briefcase className={className} strokeWidth={1.75} />;
    case 'clock':
      return <Clock className={className} strokeWidth={1.75} />;
    case 'plane':
      return <Plane className={className} strokeWidth={1.75} />;
    case 'languages':
      return <Languages className={className} strokeWidth={1.75} />;
  }
};
