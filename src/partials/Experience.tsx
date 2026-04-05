import { GradientText, Section } from 'astro-boilerplate-components';

const experiences = [
  {
    company: 'SynergySuite',
    role: 'Senior Backend Engineer',
    period: '2020 – Present',
    highlights: [
      'Developed and maintained cloud-native backend services for a multi-tenant SaaS platform serving 30+ enterprise clients (up to 2000 locations)',
      'Designed and implemented Spring Boot microservices handling integrations, reporting, and data synchronization',
      'Integrated with 20+ POS systems using REST, SOAP, and SFTP protocols for high-volume data ingestion',
      'Reduced third-party API requests by ~50% by implementing Redis-based caching and rate limiting',
      'Built and maintained asynchronous processing pipelines using AWS SQS FIFO queues',
      'Deployed and operated services on AWS (ECS, EC2, S3, SQS, SNS, CloudWatch, ECR)',
      'Automated CI/CD pipelines using Jenkins, Docker, and Bitbucket',
      'Diagnosed and resolved complex production issues in distributed systems',
      'Designed monitoring and alerting systems to detect data inconsistencies',
      'Wrote integration tests for complex workflows, improving system reliability and reducing regressions',
    ],
    logo: '/assets/images/synergysuite.jpeg',
  },
  {
    company: 'CoreIT',
    role: 'Full Stack Engineer',
    period: '2017 – 2020',
    highlights: [
      'Developed enterprise banking and public-sector systems using Java EE and JBoss',
      'Built workflow-driven applications using BPM tools (jBPM, IBM BPM)',
      'Implemented business rules using Drools for financial systems and risk processing',
      'Integrated with external systems and government registries via APIs',
      'Implemented authentication and authorization using Keycloak',
      'Deployed and maintained on-premise environments with Docker and CI/CD pipelines (GitLab CI)',
      'Mentored junior developers and contributed to improving team practices and code quality',
    ],
    logo: '/assets/images/citlogo.jpg',
  },
];

const Experience = () => (
  <Section
    title={
      <>
        Work <GradientText>Experience</GradientText>
      </>
    }
  >
    <div className="flex flex-col gap-8">
      {experiences.map((exp) => (
        <div
          key={exp.company}
          className="relative rounded-md border border-slate-700 bg-slate-800 p-6"
        >
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-slate-600 bg-slate-700">
                <img
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  className="h-14 w-14 rounded-md object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                <p className="text-sm font-medium text-cyan-400">{exp.role}</p>
              </div>
            </div>
            <span className="text-sm text-gray-400">{exp.period}</span>
          </div>
          <ul className="flex flex-col gap-2 text-gray-300">
            {exp.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
);

export { Experience };
