import { GradientText, Section } from 'astro-boilerplate-components';

const skillGroups = [
  {
    title: 'Backend',
    skills: ['Java', 'Spring Boot', 'JPA/Hibernate'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS (SQS, ECS, S3, SNS)', 'Docker', 'Jenkins'],
  },
  {
    title: 'Data',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'DynamoDB'],
  },
  {
    title: 'Architecture',
    skills: [
      'Microservices',
      'Distributed Systems',
      'API Integrations (REST/SOAP/SFTP)',
    ],
  },
];

const Skills = () => (
  <Section
    title={
      <>
        Technical <GradientText>Skills</GradientText>
      </>
    }
  >
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {skillGroups.map((group) => (
        <div
          key={group.title}
          className="rounded-md bg-slate-800 p-5"
        >
          <h3 className="mb-3 text-lg font-semibold text-white">
            {group.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-slate-700 px-3 py-1 text-sm text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export { Skills };
