import { GradientText, Section } from 'astro-boilerplate-components';

const CTA = () => (
  <Section>
    <div className="text-center">
      <h2 className="text-2xl font-bold">
        Let's Work <GradientText>Together</GradientText>
      </h2>
      <p className="mt-4 text-gray-400">
        I'm a backend engineer focused on building scalable systems,
        integrations, and distributed architectures.
      </p>
      <p className="mt-2 text-gray-400">
        If you're working on something interesting or need help with backend
        systems, feel free to reach out.
      </p>
      <div className="mt-6 flex flex-col items-center gap-2 text-sm">
        <a
          href="mailto:pavlee43@gmail.com"
          className="text-cyan-400 hover:underline"
        >
          pavlee43@gmail.com
        </a>
        <a
          href="https://github.com/pavlee"
          className="text-cyan-400 hover:underline"
          target="_blank"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/pavle-milic"
          className="text-cyan-400 hover:underline"
          target="_blank"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </Section>
);

export { CTA };
