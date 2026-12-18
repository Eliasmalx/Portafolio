export function profile(locale: 'es' | 'en') {
  const en = locale === 'en';
  const skills = [
    [
      en ? 'Core stack' : 'Tecnologías principales',
      'Python, JavaScript, React, PostgreSQL, Git, GitHub',
    ],
    [
      en ? 'Backend and data' : 'Backend y datos',
      'FastAPI, Flask, Node.js, Express, NestJS, MySQL, Supabase, SQLAlchemy, Prisma',
    ],
    [
      en ? 'Frontend and deployment' : 'Frontend y despliegue',
      'TypeScript, Astro, HTML, CSS, Tailwind CSS, Docker, Vercel, Render, Cloudflare',
    ],
    [
      en ? 'AI and automation' : 'IA y automatización',
      en
        ? 'Gemini, OpenRouter, LLM integrations and VBA'
        : 'Gemini, OpenRouter, integraciones LLM y VBA',
    ],
  ];
  const experience = en
    ? [
        [
          'July 2026 — present',
          'Full Stack Developer',
          'Independent projects',
          'Worked on the SysDental dental management system, content management for Lisbeth Estética and a quote request form for AF21OPCION.',
        ],
        [
          'May — June 2026',
          'Full Stack Developer',
          'Hey Planters',
          'Professional internship developing SaaS features with NestJS, Prisma, PostgreSQL and OpenRouter.',
        ],
        [
          'February 2026',
          'Backend Developer',
          'Igrowker ISA',
          'Certified work simulation: REST APIs, clinical report processing, validation and testing.',
        ],
        [
          '2016 — 2025',
          'Self-employed IT technician',
          'AF21OPCION',
          'Technical support, systems maintenance, web development and VBA automation.',
        ],
      ]
    : [
        [
          'julio 2026 — actualidad',
          'Full Stack Developer',
          'Proyectos independientes',
          'Colaboré en la evolución del sistema de gestión dental SysDental, la gestión de contenidos de Lisbeth Estética y el formulario de cotización de AF21OPCION.',
        ],
        [
          'mayo — junio 2026',
          'Full Stack Developer',
          'Hey Planters',
          'Prácticas profesionales en funcionalidades SaaS con NestJS, Prisma, PostgreSQL y OpenRouter.',
        ],
        [
          'febrero 2026',
          'Backend Developer',
          'Igrowker ISA',
          'Simulación profesional certificada: APIs REST, procesamiento de informes clínicos, validación y testing.',
        ],
        [
          '2016 — 2025',
          'Técnico informático autónomo',
          'AF21OPCION',
          'Soporte técnico, mantenimiento de sistemas, desarrollo web y automatización con VBA.',
        ],
      ];

  experience.push([
    '2017 — 2024',
    en
      ? 'Inventory control and automation'
      : 'Control de inventario y automatización',
    'Kooyman B.V.',
    en
      ? 'I started in sales and moved into inventory control in 2020, where I automated tasks with Excel and VBA.'
      : 'Empecé en ventas y en 2020 pasé a control de inventario, donde automaticé tareas con Excel y VBA.',
  ]);
  const languages = [
    [en ? 'Spanish' : 'Español', 'C2'],
    [en ? 'English' : 'Inglés', 'B2'],
    ['Papiamento', 'C2'],
    [en ? 'Dutch' : 'Neerlandés', 'A2'],
  ];
  const education = [
    [
      '2026',
      en ? 'AI Agent Development' : 'Desarrollo de Agentes de IA',
      'BIG School',
    ],
    ['2025', 'Full Stack Developer Bootcamp', '4Geeks Academy'],
  ];
  return { skills, experience, education, languages };
}
