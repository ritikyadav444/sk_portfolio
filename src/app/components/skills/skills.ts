import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal';

interface SkillGroup {
  title: string;
  icon: string;
  color: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  imports: [ScrollRevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  groups: SkillGroup[] = [
    { title: 'ABAP Development', icon: 'code', color: 'violet', items: ['ABAP Cloud', 'Classical ABAP', 'RAP', 'CDS Views', 'Behavior Definitions', 'SAP Fiori', 'ALV Reports', 'Adobe Forms', 'Eclipse ADT'] },
    { title: 'Integration', icon: 'zap', color: 'cyan', items: ['OData Services', 'OData V4', 'SOAP APIs', 'Service Bindings', 'Communication Scenarios', 'SAP Business Accelerator Hub', 'Postman'] },
    { title: 'Enhancements', icon: 'layers', color: 'green', items: ['BAdIs', 'BAPIs', 'User Exits', 'Implicit Enhancements', 'Explicit Enhancements', 'Key User Extensibility', 'Custom Fields & Logic'] },
    { title: 'SAP Platforms', icon: 'database', color: 'yellow', items: ['S/4HANA Public Cloud', 'S/4HANA Private Cloud', 'ECC', 'Business ByDesign (ByD)', 'Vistex', 'BTP', 'Joule Studio'] },
    { title: 'Functional Areas', icon: 'shield', color: 'red', items: ['Financial Accounting (FI)', 'Materials Management (MM)', 'Sales & Distribution (SD)', 'Production Planning (PP)', 'Quality Management (QM)', 'Warehouse Management (WM)'] },
    { title: 'Other Skills', icon: 'wrench', color: 'purple', items: ['Clean Core', 'Performance Tuning', 'Unit Testing', 'Technical Specifications', 'Transport Management', 'Production Support', 'AI-Assisted Development'] },
  ];
}
