import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';

interface Job {
  company: string;
  role: string;
  period: string;
  bullets: string[];
}

@Component({
  selector: 'app-experience',
  imports: [ScrollRevealDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  isDark = inject(ThemeService).isDark;

  jobs: Job[] = [
    {
      company: 'Percipere',
      role: 'SAP ABAP Developer / Associate Consultant',
      period: 'Aug 2024 – Present',
      bullets: [
        'Delivered SAP ABAP development and support across projects spanning <strong class="t-strong">S/4HANA Public Cloud, Private Cloud, ECC, and Business ByDesign</strong> environments across the Chemicals, Power & Energy, Logistics, Media, and Food & Beverage Retail industries.',
        'Developed and tested custom APIs, SOAP APIs and <strong class="t-strong">OData services</strong> for warehouse tasks, physical inventory, outbound delivery Proof of Delivery (POD) and return picking.',
        'Built custom <strong class="t-strong">CDS views and APIs</strong> published an OData V4 Web API using Eclipse ADT.',
        'Configured communication users, systems, scenarios and arrangements for custom and standard SAP services.',
        'Implemented a <strong class="t-strong">BADI and custom fields</strong> (Key User Extensibility) in the warehouse task app.',
        'Built <strong class="t-strong">RAP applications</strong> integrated with the standard API, with custom Job Applications, Job Catalogs and OData services to schedule and monitor background jobs.',
        'Enhanced ByD stock overview and logistics reports, built custom master data and delivered change requests for site logistics.',
        'Developed <strong class="t-strong">Adobe Forms</strong> on public and private cloud across PP, FI, MM and SD.',
        'Extended standard functionality using <strong class="t-strong">BAdIs, BAPIs and Implicit Enhancements</strong>.',
        'Developed pricing procedure routines, User Exits and <strong class="t-strong">ALV reports</strong>, including Vistex solutions (ECC), and set up Fiori tiles for transaction codes (Private Cloud).',
      ],
    },
    {
      company: 'Aarav Logistics',
      role: 'Web Developer',
      period: 'Jan 2023 – Mar 2023',
      bullets: [
        'Built a <strong class="t-strong">responsive company website</strong> (HTML, CSS, JavaScript) with service pages and enquiry forms, giving Aarav Logistics an online presence and a channel for customer leads.',
      ],
    },
  ];
}
