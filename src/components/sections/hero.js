import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  min-height: 100vh;
  padding-top: var(--nav-height);
  align-items: center;
`;

const HeroContent = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, 0.8fr);
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const HeroLeft = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const HeroRight = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 320px;

  @media (max-width: 768px) {
    min-height: auto;
    justify-content: flex-start;
    margin-top: 2rem;
  }
`;

const YoutubeButton = styled.a`
  ${({ theme }) => theme.mixins.bigButton};
  border: 1px solid var(--green);
  color: #e9e3e3;
  &:hover {
    color: #000000;
    background: #ff0000;
  }
  background: #20095b;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  transition: var(--transition);

  &:hover {
    transform: translateY(-3px);
    background: rgba(100, 255, 218, 0.08);
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, [prefersReducedMotion]);

  const one = <h1><b>Hi, I am</b></h1>;
  const two = <h2 className="big-heading">Sanidhya.</h2>;
  const three = (
    <h4>
      A Full Stack Software Engineer with a strong focus on creating innovative and efficient solutions
    </h4>
  );
  const four = (
    <p>
      I am a Computer Science graduate student at the University of Southern California with over two years of experience as a Software Developer, specializing in Salesforce development, debugging, and quality assurance.
      <br />
      I have strong foundation in programming (Python, C++, Java) and full-stack technologies, with hands-on experience in machine learning, data analytics, and cloud platforms.
      <br />
      Have proven ability to work in Agile environments, automate testing processes, and improve system reliability through data-driven solutions.
      <br />
      Experienced in building scalable applications, developing AI-based systems, and optimizing workflows.
    </p>
  );

  const items = [one, two, three, four];

  return (
    <StyledHeroSection>
      <HeroContent>
        <HeroLeft>
          {prefersReducedMotion ? (
            <>
              {items.map((item, i) => (
                <div key={i}>{item}</div>
              ))}
            </>
          ) : (
            <TransitionGroup component={null}>
              {isMounted &&
                items.map((item, i) => (
                  <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                    <div style={{ transitionDelay: `${i + 1}00ms` }}>{item}</div>
                  </CSSTransition>
                ))}
            </TransitionGroup>
          )}
        </HeroLeft>

        <HeroRight>
          <YoutubeButton
            href="https://youtu.be/TOfTUvGPXs4?si=ekfO04bJDgZ9X0yU"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit YouTube channel"
          >
            <span>▶</span>
            <span>Video Resume</span>
          </YoutubeButton>
        </HeroRight>
      </HeroContent>
    </StyledHeroSection>
  );
};

export default Hero;