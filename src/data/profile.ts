export function profile(locale: 'es' | 'en') {
  const en = locale === 'en';
  const skills = [
    [
      'Backend',
      'Python, FastAPI, Flask, Node.js, Express, PostgreSQL, REST APIs',
    ],
    [
      'Frontend',
      'React, TypeScript, JavaScript, Astro, HTML, CSS, Tailwind CSS',
    ],
    [
      en ? 'Data and tooling' : 'Data y tooling',
      'Supabase, SQLAlchemy, Prisma, Docker, Git, Vercel, Cloudflare',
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
          '2026 — present',
          'Full Stack Developer',
          'Independent projects',
          'Contributions to SysDental, Lisbeth Estética and AF21OPCION.',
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
          '2026 — actualidad',
          'Full Stack Developer',
          'Proyectos independientes',
          'Colaboraciones en SysDental, Lisbeth Estética y AF21OPCION.',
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

  return { skills, experience };
}
