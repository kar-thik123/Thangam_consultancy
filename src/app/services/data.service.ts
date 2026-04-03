import { Injectable } from '@angular/core';

export interface Service {
  icon: string;
  num: string;
  std: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface VasCard {
  icon: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface BlogPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class DataService {

  readonly phone    = '+91 95663 42067';
  readonly email    = 'info@thangamconsulting.com';
  readonly whatsapp = '919566342067';
  readonly address  = '5/46E, Kaniyur, Karumathampatti, Coimbatore – 641659';
  readonly addressFull = 'THANGAM & CO, 5/46E, Kaniyur,\nKarumathampatti, Coimbatore,\nTamil Nadu – 641659';
  readonly mapSrc = 'https://maps.google.com/maps?q=11.104660,77.175440&z=17&ie=UTF8&iwloc=&output=embed';

  readonly stats = [
    { num: '2021', label: 'Established' },
    { num: 'Multiple',  label: 'ISO Standards' },
    { num: '150+',  label: 'Clients Served' },
    { num: 'Multiple',   label: 'Industries' }
  ];

  readonly services: Service[] = [
    { icon: 'fas fa-medal',      num: '01', std: 'ISO 9001:2015', title: 'Quality Management System',        desc: 'Gap analysis, documentation, implementation, training, and pre-certification audit support.',                          tags: ['Gap Analysis','Documentation','Training','Audit'] },
    { icon: 'fas fa-leaf',       num: '02', std: 'ISO 14001:2015',title: 'Environmental Management System',  desc: 'Aspect impact analysis, legal compliance register, documentation and EMS implementation.',                           tags: ['Compliance','Aspects & Impacts','Documentation'] },
    { icon: 'fas fa-hard-hat',   num: '03', std: 'ISO 45001:2018',title: 'OH&S Management System',          desc: 'Hazard identification, risk assessment, safety procedures and OH&S certification support.',                           tags: ['Risk Assessment','Safety Procedures','Training'] },
    { icon: 'fas fa-utensils',   num: '04', std: 'ISO 22000:2018',title: 'Food Safety Management System',   desc: 'FSMS design, HACCP plan, PRPs and OPRPs, food safety team support and certification prep.',                          tags: ['HACCP','PRPs','GMP'] },
    { icon: 'fas fa-shield-alt', num: '05', std: 'ISO 27001:2022',title: 'Information Security Management', desc: 'ISMS framework, asset inventory, risk treatment, SoA development and certification support.',                         tags: ['ISMS','Risk Treatment','SoA'] },
    { icon: 'fas fa-stethoscope',num: '06', std: 'ISO 13485',     title: 'Medical Device QMS',              desc: 'QMS for medical device manufacturers aligned to ISO 13485 requirements.',                                            tags: ['Medical Devices','QMS','Compliance'] },
    { icon: 'fas fa-car',        num: '07', std: 'IATF 16949',    title: 'Automotive Quality Management',   desc: 'APQP, PPAP, FMEA, MSA and SPC support for IATF 16949 certification.',                                              tags: ['APQP','PPAP','FMEA'] },
    { icon: 'fas fa-seedling',   num: '08', std: 'HACCP',         title: 'Food Safety – HACCP',             desc: 'Hazard Analysis Critical Control Points system development and implementation.',                                      tags: ['Hazard Analysis','CCP','Documentation'] },
    { icon: 'fas fa-clinic-medical',num:'09',std:'GMP',           title: 'Good Manufacturing Practice',     desc: 'GMP compliance assessment, procedure development and training.',                                                      tags: ['Compliance','Procedures','Training'] },
    { icon: 'fas fa-bolt',       num: '10', std: 'ISO 50001',     title: 'Energy Management System',        desc: 'Energy review, baseline, objectives and EnMS implementation.',                                                       tags: ['Energy Review','EnPI','Audit'] },
    { icon: 'fas fa-layer-group',num: '11', std: 'IMS',           title: 'Integrated Management System',    desc: 'Combine QMS + EMS + OHSMS into a single Integrated Management System.',                                            tags: ['Multi-standard','Integration','Documentation'] }
  ];

  readonly trainingCards = [
    { icon: 'fas fa-lightbulb',  title: 'ISO Awareness Training',   desc: 'Foundation-level training to help employees understand ISO standards and their role.' },
    { icon: 'fas fa-search',     title: 'Internal Auditor Training', desc: 'Develop competent internal auditors for effective system audits aligned to ISO requirements.' },
    { icon: 'fas fa-cogs',       title: 'Implementation Training',   desc: 'Hands-on training to guide your team through practical ISO implementation.' },
    { icon: 'fas fa-file-alt',   title: 'Documentation Training',    desc: 'Create and control documents and records aligned to ISO requirements.' },
    { icon: 'fas fa-users',      title: 'Customized Training',      desc: 'Leadership workshops on management review, KPIs, and strategic ISO planning.' }
  ];

  readonly industries = [
    { img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=75&v=2', icon: 'fas fa-tools',    name: 'Engineering' },
    { img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=75&v=2', icon: 'fas fa-car',      name: 'Automobile' },
    { img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&q=75&v=2', icon: 'fas fa-industry', name: 'Foundry' },
    { img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=75&v=2', icon: 'fas fa-apple-alt', name: 'Food Processing' },
    { img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=75&v=2', icon: 'fas fa-cog',      name: 'Manufacturing' },
    { img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=75&v=2', icon: 'fas fa-shopping-bag',name: 'Garments' },
    { img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=75&v=2', icon: 'fas fa-flask',    name: 'Process Industries' },
    { img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=75&v=2', icon: 'fas fa-briefcase',name: 'Service Sector' },
    { img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=75&v=2', icon: 'fas fa-tshirt', name: 'Textile' },
    
  ];

  readonly clientsRow1 = [
    { initials: 'BE', color: '#F2C94C', name: 'Brightsun Engineering & Fabrication', logo: 'assets/images/clients/Brightsun.jpeg' },
    { initials: 'IM', color: '#68D391', name: 'Inoble Mech Way Pvt Ltd',             logo: 'assets/images/clients/inoble-1-1.png' },
    { initials: 'DD', color: '#FC8181', name: 'Deiveegam Dyers',                      logo: 'assets/images/clients/Deiveegam Dyers Logo.jpeg' },
    { initials: 'KK', color: '#63B3ED', name: 'K K Balusamy and Co',                  logo: 'assets/images/clients/KKB.jpeg' },
    { initials: 'ZM', color: '#B794F4', name: 'Zahoransky Moulds & Machines Pvt Ltd', logo: 'assets/images/clients/Zahoransky.jpeg' },
    { initials: 'CM', color: '#F6AD55', name: 'CMD Engineering Solutions',             logo: 'assets/images/clients/CMD.jpg.jpeg' },
    { initials: 'JA', color: '#76E4F7', name: 'Jobboss Automation Pvt Ltd',           logo: 'assets/images/clients/JOBOSS LOGO.jpeg' },
    { initials: 'PW', color: '#F2C94C', name: 'Muthupattern Works',                   logo: 'assets/images/clients/Muthupattern works.jpeg' }
  ];

  readonly clientsRow2 = [
    { initials: 'VC', color: '#9AE6B4', name: 'Valvtorq Controls',              logo: 'assets/images/clients/Valetorq.jpeg' },
    { initials: 'GE', color: '#FBD38D', name: 'Gands Engineering & Construction',logo: 'assets/images/clients/GANDS.jpeg' },
    { initials: 'MC', color: '#B794F4', name: 'MDS Cocos',                       logo: 'assets/images/clients/MDS_Logo-1536x1536.png' },
    { initials: 'CS', color: '#76E4F7', name: 'CNC Smart Shop',                  logo: 'assets/images/clients/CNC SMART SHOP.jpeg' },
    { initials: 'EA', color: '#F6AD55', name: 'Elite Automation',                logo: 'assets/images/clients/ELITE AUTOMATION LOGO.jpeg' },
    { initials: 'ME', color: '#FC8181', name: 'Maheswary Engineering Works',     logo: 'assets/images/clients/MEW.jpg.jpeg' },
    { initials: 'PA', color: '#63B3ED', name: 'Penta Automation',                logo: 'assets/images/clients/penta.jpg.jpeg' }
  ];

  readonly vasCards: VasCard[] = [
    { icon: 'fas fa-certificate',     title: 'Compliance Certification Support',      desc: 'SA8000, SEDEX and legal compliance certification assistance for global buyers.',                               tags: ['SA8000','SEDEX','Legal Compliance'] },
    { icon: 'fas fa-search',          title: 'Internal Audits & Management Review',   desc: 'Structured internal audit services and management review facilitation.',                                      tags: ['Internal Audit','NCR Closure'] },
    { icon: 'fas fa-handshake',       title: 'Customer Audit Support',                desc: 'Preparation and support for customer and second-party audit visits.',                                        tags: ['2nd Party Audit','Preparation'] },
    { icon: 'fas fa-broom',           title: '5S Implementation & Training',          desc: 'Systematic 5S workplace organization for improved operational efficiency.',                                  tags: ['Sort','Set in Order','Standardize','Sustain'] },
    { icon: 'fas fa-fire-extinguisher',title: 'PESO Certification Support',           desc: 'Support for PESO licensing and certification requirements.',                                                 tags: ['PESO','Licensing'] },
    { icon: 'fas fa-file-contract',   title: 'Factory License Assistance',            desc: 'Factory license application, renewal, and compliance documentation.',                                       tags: ['Factory Act','Renewal'] }
  ];

  readonly envMonitoring = [
    { icon: 'fas fa-file-signature',  label: 'Consent to Establish (CTE) Order, Consent to Operate (CTO) Order, Renewal of Consent Order (RCO) and CTE & CTO Expansion / Extension' },
    { icon: 'fas fa-exclamation-triangle', label: 'Authorization for Hazardous Waste / E-Waste / Bio-Medical Waste Management' },
    { icon: 'fas fa-tint',            label: 'NOC for Abstract Ground Water from State Ground Water Board.' },
    { icon: 'fas fa-clipboard-check', label: 'Environmental Impact Assessment (EIA)' },
    { icon: 'fas fa-tasks',           label: 'Environmental Management Plan (EMP)' },
    { icon: 'fas fa-microscope',      label: 'Environmental Monitoring (Ambient Air Quality, Stack Survey, Noise Level Survey, VOC Survey, Lux Level Study, Water and Waste Water Analysis).' },
    { icon: 'fas fa-file-contract',   label: 'Environmental Compliance Report to MoEF&CC, CPCB & SPCB' },
    { icon: 'fas fa-search',           label: 'EH&S Legal Compliance Audit / Gap Analysis' },
    { icon: 'fas fa-tint',            label: 'EMS Audit / Water Audit' },
    { icon: 'fas fa-users',           label: 'EMS Awareness Training' }
  ];

  readonly blogPosts: BlogPost[] = [
    {
      slug: 'iso-9001-guide',
      category: 'ISO 9001',
      date: 'March 10, 2025',
      title: 'Complete Guide to ISO 9001:2015 Certification for Manufacturers',
      excerpt: 'A step-by-step overview of the ISO 9001:2015 certification process — from gap analysis to certification audit, documentation, and continual improvement.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=640&q=80'
    },
    {
      slug: 'iso-45001-safety',
      category: 'ISO 45001',
      date: 'February 20, 2025',
      title: 'Why ISO 45001 is Critical for Occupational Health & Safety',
      excerpt: 'Understand how ISO 45001:2018 helps organizations eliminate workplace hazards, reduce incidents, and build a safer working environment.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=640&q=80'
    },
    {
      slug: 'iso-22000-haccp',
      category: 'Food Safety',
      date: 'January 15, 2025',
      title: 'ISO 22000 & HACCP: Food Safety Management Explained',
      excerpt: 'How ISO 22000 and HACCP work together to ensure food safety across the supply chain — from raw materials to the end consumer.',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=640&q=80'
    }
  ];

  getBlogPost(slug: string): BlogPost | undefined {
    return this.blogPosts.find(p => p.slug === slug);
  }

  getYear(): number {
    return new Date().getFullYear();
  }
}
