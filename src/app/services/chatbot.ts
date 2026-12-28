import { Injectable } from '@angular/core';

export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
}

interface KnowledgeEntry {
  keywords: string[];
  response: string;
}

@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private knowledge: KnowledgeEntry[] = [
    {
      keywords: ['who', 'about', 'introduce', 'tell me about', 'shaina', 'yourself', 'summary', 'overview', 'profile'],
      response: "Shaina Katoch is an SAP ABAP Developer and SAP Technical Consultant with 2.5 years of experience in ABAP development and support across SAP S/4HANA Public Cloud, S/4HANA Private Cloud, SAP ECC and SAP Business ByDesign (ByD). She develops RAP Applications, OData services, custom ABAP reports, ALV reports and Adobe Forms across FI, MM, SD, PP, QM, WM and Vistex."
    },
    {
      keywords: ['experience', 'work', 'job', 'company', 'career', 'where does she work', 'current role', 'employment'],
      response: "Shaina currently works at Percipere as an SAP ABAP Developer / Associate Consultant since August 2024. She delivers SAP ABAP development and support across projects spanning S/4HANA Public Cloud, Private Cloud, ECC, and Business ByDesign environments across the Chemicals, Power & Energy, Logistics, Media, and Food & Beverage Retail industries. Before that, she worked at Aarav Logistics (Jan-Mar 2023) building their responsive company website."
    },
    {
      keywords: ['percipere', 'current', 'consultant', 'associate'],
      response: "At Percipere, Shaina delivers SAP ABAP development across multiple SAP environments. She has developed custom APIs, SOAP APIs and OData services, built RAP applications, implemented BAdIs and custom fields, developed Adobe Forms, and created ALV reports including Vistex solutions. She works across industries including Chemicals, Power & Energy, Logistics, Media, and Food & Beverage Retail."
    },
    {
      keywords: ['rap', 'restful', 'application programming'],
      response: "Shaina has built RAP (RESTful Application Programming) applications integrated with standard APIs, with custom Job Applications, Job Catalogs and OData services to schedule and monitor background jobs. This is part of her work at Percipere on S/4HANA environments."
    },
    {
      keywords: ['odata', 'api', 'service', 'integration', 'soap'],
      response: "Shaina has extensive experience with OData services and APIs. She has developed and tested custom APIs, SOAP APIs and OData services for warehouse tasks, physical inventory, outbound delivery Proof of Delivery (POD) and return picking. She has also built custom CDS views and APIs published as OData V4 Web APIs using Eclipse ADT."
    },
    {
      keywords: ['abap', 'cloud', 'classical', 'development'],
      response: "Shaina is proficient in both ABAP Cloud and Classical ABAP. She develops RAP Applications, CDS Views, Behavior Definitions, ALV Reports, Adobe Forms, and uses Eclipse ADT. She holds the SAP Certified Back-End Developer (ABAP Cloud) certification."
    },
    {
      keywords: ['project', 'built', 'portfolio project', 'side project', 'personal project'],
      response: "Shaina has three notable projects: 1) AGI App — a Flutter mobile app for students with a React admin dashboard connected to Firebase. 2) Cyclone Intensity Estimation — a CNN model to estimate cyclone intensity from INSAT-3D satellite images. 3) Drowsiness Detection System — a real-time driver fatigue detection system using Python, OpenCV, and Firebase."
    },
    {
      keywords: ['agi', 'atharva', 'flutter', 'mobile app', 'student app'],
      response: "The AGI App (Atharva Group of Institutions Application) is a Flutter mobile app that lets students view results, notices, timetables, and faculty details. Shaina also built a React admin dashboard connected to Firebase for managing academic content, pushing real-time updates, and controlling user access and permissions."
    },
    {
      keywords: ['cyclone', 'cnn', 'intensity', 'satellite', 'insat'],
      response: "Shaina developed a Convolutional Neural Network (CNN) model to estimate cyclone intensity from INSAT-3D satellite images. The project involved preprocessing imagery through cropping, resizing and normalization, applying data augmentation, and training the CNN to learn cloud patterns linked to storm strength. Predictions were evaluated using MAE and RMSE error metrics."
    },
    {
      keywords: ['drowsiness', 'detection', 'driver', 'fatigue', 'opencv', 'camera'],
      response: "Shaina built a real-time Drowsiness Detection System to detect driver fatigue from a live camera feed. It tracks facial landmarks to monitor eye movement and mouth opening, applies EAR and MAR thresholds to identify prolonged eye closure and yawning, triggers instant audio alerts, and integrates Firebase for remote timestamped monitoring."
    },
    {
      keywords: ['skill', 'tech', 'technology', 'stack', 'what can', 'proficient', 'know'],
      response: "Shaina's core skills include: ABAP Development (ABAP Cloud, Classical ABAP, RAP, CDS Views, SAP Fiori, ALV Reports, Adobe Forms, Eclipse ADT), Integration (OData Services, SOAP APIs, Service Bindings, Communication Scenarios), Enhancements (BAdIs, BAPIs, User Exits, Key User Extensibility), SAP Platforms (S/4HANA Public & Private Cloud, ECC, ByD, Vistex, BTP, Joule Studio), and Functional Areas (FI, MM, SD, PP, QM, WM)."
    },
    {
      keywords: ['badi', 'bapi', 'user exit', 'enhancement', 'extensibility'],
      response: "Shaina is experienced in SAP enhancements including BAdIs, BAPIs, User Exits, Implicit and Explicit Enhancements, and Key User Extensibility (Custom Fields and Logic). She has implemented a BADI and custom fields in the warehouse task app and extended standard functionality using these enhancement techniques."
    },
    {
      keywords: ['adobe', 'form', 'forms', 'report', 'alv'],
      response: "Shaina has developed Adobe Forms on both public and private cloud across PP, FI, MM and SD modules. She has also developed ALV reports, pricing procedure routines, and User Exits, including Vistex solutions on ECC."
    },
    {
      keywords: ['cds', 'view', 'views', 'fiori', 'eclipse'],
      response: "Shaina builds custom CDS views and APIs, publishing them as OData V4 Web APIs using Eclipse ADT. She also works with SAP Fiori, setting up Fiori tiles for transaction codes on Private Cloud environments."
    },
    {
      keywords: ['s4hana', 's/4hana', 'ecc', 'byd', 'bydesign', 'platform', 'cloud'],
      response: "Shaina has worked across multiple SAP platforms: S/4HANA Public Cloud, S/4HANA Private Cloud, SAP ECC, and SAP Business ByDesign (ByD). She also has experience with Vistex, SAP BTP, and Joule Studio."
    },
    {
      keywords: ['certification', 'certified', 'certificate', 'joule', 'claude'],
      response: "Shaina holds three certifications: 1) SAP Certified Joule Studio Developer (SAP, Dec 2026 - Dec 2027), 2) SAP Certified Back-End Developer, ABAP Cloud (SAP), and 3) Claude 101 from Claude Academy, Anthropic (Dec 2026)."
    },
    {
      keywords: ['education', 'college', 'university', 'degree', 'study', 'academic'],
      response: "Shaina holds a Bachelor of Engineering in Information Technology from the University of Mumbai (2020-2024)."
    },
    {
      keywords: ['leadership', 'lead', 'chairperson', 'community', 'csi', 'gdsc', 'club', 'organize'],
      response: "Shaina has held two leadership roles: 1) Chairperson, CSI ACE — led a 30+ member student technical community and organized 10+ workshops/events. 2) Web Lead, GDSC ACE — managed the chapter website and event/registration pages for 500+ student members."
    },
    {
      keywords: ['fi', 'mm', 'sd', 'pp', 'qm', 'wm', 'functional', 'module'],
      response: "Shaina works across multiple SAP functional areas: Financial Accounting (FI), Materials Management (MM), Sales and Distribution (SD), Production Planning (PP), Quality Management (QM), and Warehouse Management (WM)."
    },
    {
      keywords: ['warehouse', 'inventory', 'logistics', 'delivery', 'pod'],
      response: "Shaina has developed and tested custom APIs, SOAP APIs and OData services specifically for warehouse tasks, physical inventory, outbound delivery Proof of Delivery (POD) and return picking at Percipere. She also implemented a BADI and custom fields in the warehouse task app."
    },
    {
      keywords: ['vistex', 'pricing'],
      response: "Shaina has developed pricing procedure routines, User Exits and ALV reports, including Vistex solutions on ECC. She also set up Fiori tiles for transaction codes on Private Cloud environments."
    },
    {
      keywords: ['clean core', 'performance', 'tuning', 'best practice'],
      response: "Shaina focuses on Clean Core principles and performance tuning in her SAP development work. She also practices unit testing, creates technical specifications, manages transports, and provides production support."
    },
    {
      keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'connect'],
      response: "You can reach Shaina at: Email — shainakatoch05@gmail.com, Phone — 9015065837. Feel free to connect with her on LinkedIn!"
    },
    {
      keywords: ['aarav', 'logistics', 'website', 'web developer'],
      response: "At Aarav Logistics (Jan-Mar 2023), Shaina built a responsive company website (HTML, CSS, JavaScript) with service pages and enquiry forms, giving the company an online presence and a channel for customer leads."
    },
    {
      keywords: ['hello', 'hi', 'hey', 'greetings', 'sup', 'good morning', 'good evening'],
      response: "Hello! I'm Shaina's portfolio assistant. Ask me anything about her SAP experience, skills, projects, certifications, or background. For example: 'What SAP modules does she work with?' or 'Tell me about her certifications.'"
    },
    {
      keywords: ['thank', 'thanks', 'bye', 'goodbye', 'see you', 'great'],
      response: "You're welcome! Feel free to reach out to Shaina directly at shainakatoch05@gmail.com if you'd like to discuss opportunities. Have a great day!"
    },
    {
      keywords: ['strength', 'best at', 'strongest', 'highlight', 'achievement'],
      response: "Key highlights: 2.5 years of SAP ABAP experience across multiple cloud and on-premise platforms, 3 professional certifications (including 2 from SAP), experience across 5+ SAP functional modules, built RAP applications and OData services, and led a 30+ member tech community as CSI Chairperson."
    },
    {
      keywords: ['btp', 'business technology platform', 'joule'],
      response: "Shaina has experience with SAP BTP (Business Technology Platform) and Joule Studio. She holds the SAP Certified Joule Studio Developer certification, demonstrating her proficiency in SAP's AI-powered development tools."
    },
  ];

  getResponse(input: string): string {
    const lower = input.toLowerCase().trim();
    let bestMatch: KnowledgeEntry | null = null;
    let bestScore = 0;

    for (const item of this.knowledge) {
      let score = 0;
      for (const kw of item.keywords) {
        if (lower.includes(kw)) {
          score += kw.split(' ').length;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && bestScore > 0) {
      return bestMatch.response;
    }

    return "I'm not sure about that specific detail. Try asking about Shaina's SAP experience, skills, projects, certifications, education, or leadership roles!";
  }

  getSuggestedQuestions(): string[] {
    return [
      'What does Shaina do?',
      'Tell me about her certifications',
      'What SAP modules does she work with?',
    ];
  }
}
