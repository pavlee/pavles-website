import { GradientText, Section } from 'astro-boilerplate-components';

const projects = [
  {
    title: 'Pigeon App',
    subtitle: 'Mobile App + Backend',
    wip: true,
    description:
      'A peer-to-peer delivery platform where users can list items and others can deliver them based on their location and travel routes. Designed as a community-driven logistics solution.',
    features: [
      'Mobile app built with React Native (Android & iOS)',
      'Authentication and user flows implemented',
      'Listing system with filtering and pagination',
      'Scroll-based pagination for performance',
      'Map-based discovery system (in progress)',
      'Backend built with Spring Boot',
      'Authentication handled via Keycloak and OAuth2',
      'PostgreSQL database',
      'NGINX used for static file serving',
      'Custom thumbnail resizing to optimize bandwidth and performance',
      'Docker Compose setup for multi-service deployment',
      'GitLab CI pipeline for builds and deployment',
    ],
    tech: [
      'React Native',
      'Java',
      'Spring Boot',
      'Keycloak',
      'PostgreSQL',
      'Docker',
      'NGINX',
    ],
    links: [
      { label: 'Mobile', url: 'https://github.com/pavlee/pigeon-app-main' },
      { label: 'Backend', url: 'https://github.com/pavlee/pigeon-backend' },
    ],
    img: '/assets/images/pigeon2x.png',
  },
  {
    title: 'Retrospectre',
    subtitle: 'Retrospective Tool',
    wip: true,
    description:
      'A web-based retrospective tool for software teams, inspired by agile workflows. Designed to support collaborative retrospective sessions.',
    features: [
      'SPA built with React',
      'Supports templates for retrospectives',
      'Add/edit cards and notes',
      'Reactions and comments system',
      'Backend monorepo architecture',
      'Designed for real-time collaboration (partially implemented)',
    ],
    tech: ['React', 'Java', 'REST APIs'],
    links: [
      { label: 'UI', url: 'https://github.com/pavlee/retrospectre-ui' },
      {
        label: 'Backend',
        url: 'https://github.com/pavlee/retrospectre-monorepo',
      },
    ],
    img: '/assets/images/ghost.png',
  },
  {
    title: 'Watchlist App',
    subtitle: 'Learning Project',
    wip: false,
    description:
      'A mobile app for browsing and saving movies and TV shows, inspired by platforms like IMDb.',
    features: [
      'Built with React Native',
      'Integration with third-party movie API',
      'Watchlist functionality',
      'Search and browse movies',
      'Focus on learning mobile development and API integration',
    ],
    tech: ['React Native', 'REST APIs'],
    links: [
      { label: 'GitHub', url: 'https://github.com/pavlee/watchlist-app' },
    ],
    img: '/assets/images/popcorn.png',
  },
];

const featured = projects.filter((p) => p.wip);
const learning = projects.filter((p) => !p.wip);

const ProjectCard = ({
  project,
}: {
  project: (typeof projects)[number];
}) => (
  <div className="rounded-md border border-slate-700 bg-slate-800 p-6">
    <div className="mb-3 flex flex-wrap items-center gap-3">
      <h3 className="text-xl font-bold text-white">{project.title}</h3>
      <span className="text-sm text-gray-400">— {project.subtitle}</span>
      {project.wip && (
        <span className="rounded-full bg-yellow-500/20 px-2.5 py-0.5 text-xs font-semibold text-yellow-400">
          WIP
        </span>
      )}
    </div>

    <p className="mb-4 text-gray-300">{project.description}</p>

    <div className="mb-4 flex flex-col gap-6 md:flex-row">
      <div className="shrink-0">
        <div className="flex h-48 w-48 items-center justify-center rounded-md border border-slate-600 bg-slate-700">
          <img
            className="h-40 w-40 object-contain object-top"
            src={project.img}
            alt={project.title}
          />
        </div>
      </div>

      <div className="flex-1">
        <h4 className="mb-2 text-sm font-semibold text-gray-400">Key Features</h4>
        <ul className="flex flex-col gap-1.5 text-sm text-gray-300">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <h4 className="mb-2 text-sm font-semibold text-gray-400">Tech Stack</h4>
    <div className="mb-4 flex flex-wrap gap-2">
      {project.tech.map((t) => (
        <span
          key={t}
          className="rounded-full bg-slate-700 px-3 py-1 text-xs text-gray-300"
        >
          {t}
        </span>
      ))}
    </div>

    <div className="flex flex-wrap gap-3">
      {project.links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-slate-700 px-3 py-1.5 text-sm text-cyan-400 transition hover:bg-slate-600"
        >
          <svg
            className="h-4 w-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          {link.label}
        </a>
      ))}
    </div>
  </div>
);

const ProjectList = () => (
  <Section
    title={
      <>
        My <GradientText>Projects</GradientText>
      </>
    }
  >
    <div className="flex flex-col gap-10">
      {featured.length > 0 && (
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-400">
            🚧 Featured / Work in Progress
          </h3>
          <div className="flex flex-col gap-6">
            {featured.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      )}

      {learning.length > 0 && (
        <div>
          <h3 className="mb-4 text-lg font-semibold text-gray-400">
            📚 Learning / Experimental
          </h3>
          <div className="flex flex-col gap-6">
            {learning.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  </Section>
);

export { ProjectList };
