import {
  GradientText,
  HeroAvatar,
  Section,
} from 'astro-boilerplate-components';

const Hero = () => (
  <Section>
    <HeroAvatar
      title={
        <>
          Hi there, I'm <GradientText>Pavle Milić</GradientText> 👋
        </>
      }
      description={
        <>
          <strong>Senior Backend Engineer</strong> — Building scalable backend
          systems, microservices, and integrations for high-volume SaaS
          platforms. Specialized in{' '}
          <span className="text-cyan-400">Java</span>,{' '}
          <span className="text-cyan-400">Spring Boot</span>,{' '}
          <span className="text-cyan-400">AWS</span>, and{' '}
          <span className="text-cyan-400">distributed systems</span>.
        </>
      }
      avatar={
        <div className="h-64 w-96 overflow-hidden rounded-xl">
          <img
            className="w-full object-cover object-top scale-[160%]"
            src="/assets/images/pakamakafon.webp"
            alt="Avatar image"
            loading="lazy"
          />
        </div>
      }
      socialButtons={
        <>
          <a href="https://github.com/pavlee" target="_blank">
            <img
              className="h-12 w-12 hover:translate-y-1"
              src="/assets/images/github-icon.png"
              alt="GitHub icon"
              loading="lazy"
            />
          </a>
          <a
            className="px-2"
            href="https://linkedin.com/in/pavle-milic"
            target="_blank"
          >
            <img
              className="h-12 w-12 hover:translate-y-1"
              src="/assets/images/linkedin-icon.png"
              alt="LinkedIn icon"
              loading="lazy"
            />
          </a>
        </>
      }
    />
  </Section>
);

export { Hero };
