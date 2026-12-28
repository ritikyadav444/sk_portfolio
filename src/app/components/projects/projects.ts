import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';
import { TiltDirective } from '../../directives/tilt';

interface Project {
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  tags: { name: string; color: string }[];
  icon: string;
  iconBg: string;
}

@Component({
  selector: 'app-projects',
  imports: [ScrollRevealDirective, TiltDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: Project[] = [
    {
      title: 'AGI App',
      subtitle: 'Atharva Group of Institutions Application',
      description: 'Flutter mobile app enabling students to view results, notices, timetables, and faculty details. Includes a React admin dashboard connected to Firebase for managing academic content with real-time updates and permission controls.',
      highlights: [
        'Real-time push updates via Firebase',
        'User access and permission controls for staff and students',
      ],
      tags: [
        { name: 'Flutter', color: 'blue' },
        { name: 'React', color: 'violet' },
        { name: 'Firebase', color: 'orange' },
      ],
      icon: 'smartphone',
      iconBg: 'bg-cyan-500/10',
    },
    {
      title: 'Cyclone Intensity Estimation',
      subtitle: 'Python, CNN, INSAT-3D Imagery',
      description: 'Convolutional Neural Network model to estimate cyclone intensity from INSAT-3D satellite images. Preprocessed imagery through cropping, resizing and normalization with data augmentation to reduce overfitting.',
      highlights: [
        'Trained CNN to learn cloud patterns linked to storm strength',
        'Evaluated predictions using MAE and RMSE error metrics',
      ],
      tags: [
        { name: 'Python', color: 'green' },
        { name: 'CNN', color: 'violet' },
        { name: 'Deep Learning', color: 'red' },
        { name: 'INSAT-3D', color: 'cyan' },
      ],
      icon: 'briefcase',
      iconBg: 'bg-violet-500/10',
    },
    {
      title: 'Drowsiness Detection System',
      subtitle: 'Python, OpenCV, Firebase',
      description: 'Real-time system to detect driver fatigue from a live camera feed. Tracks facial landmarks to monitor eye movement and mouth opening, triggering instant audio alerts when drowsiness persists.',
      highlights: [
        'Applied EAR and MAR thresholds for fatigue detection',
        'Firebase integration for remote timestamped monitoring',
      ],
      tags: [
        { name: 'Python', color: 'green' },
        { name: 'OpenCV', color: 'blue' },
        { name: 'Firebase', color: 'orange' },
      ],
      icon: 'briefcase',
      iconBg: 'bg-green-500/10',
    },
  ];

  getTagClasses(color: string): string {
    const map: Record<string, string> = {
      violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
      green: 'bg-green-500/10 text-green-300 border-green-500/20',
      yellow: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
      red: 'bg-red-500/10 text-red-300 border-red-500/20',
      blue: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
      orange: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
    };
    return map[color] || map['violet'];
  }
}
