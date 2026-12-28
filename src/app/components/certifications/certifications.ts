import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  color: string;
  iconColor: string;
  iconBg: string;
}

@Component({
  selector: 'app-certifications',
  imports: [ScrollRevealDirective],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})
export class Certifications {
  certs: Certification[] = [
    {
      title: 'SAP Certified – Joule Studio Developer',
      issuer: 'SAP',
      date: 'Dec 2026 – Dec 2027',
      color: 'text-violet-400',
      iconColor: 'text-violet-400',
      iconBg: 'bg-violet-500/10',
    },
    {
      title: 'SAP Certified – Back-End Developer, ABAP Cloud',
      issuer: 'SAP',
      date: 'Verified',
      color: 'text-cyan-400',
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-500/10',
    },
    {
      title: 'Claude 101 – Claude Academy',
      issuer: 'Anthropic',
      date: 'Dec 2026',
      color: 'text-green-400',
      iconColor: 'text-green-400',
      iconBg: 'bg-green-500/10',
    },
  ];
}
