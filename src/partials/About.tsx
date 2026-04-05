import { GradientText, Section } from 'astro-boilerplate-components';

const About = () => (
  <Section
    title={
      <>
        About <GradientText>Me</GradientText>
      </>
    }
  >
    <div className="flex flex-col gap-4 text-gray-300">
      <p>
        Senior Backend Engineer with 8+ years of experience designing and
        building scalable backend systems. I specialize in microservices
        architecture, distributed systems, and third-party integrations, with a
        strong focus on reliability and production stability.
      </p>
      <p>
        Currently working on cloud-native SaaS platforms handling high-volume
        data across hundreds of locations, integrating with POS systems and
        external services.
      </p>
    </div>
  </Section>
);

export { About };
