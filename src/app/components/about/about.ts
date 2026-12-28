import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';

@Component({
  selector: 'app-about',
  imports: [ScrollRevealDirective],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  stats = [
    { value: '2.5+', label: 'Years Experience' },
    { value: '3', label: 'SAP Certifications' },
    { value: '5+', label: 'SAP Modules' },
  ];
}
