'use client';

import React from 'react';
import styled from 'styled-components';
import {
  FiBookOpen,
  FiCode,
  FiGlobe,
  FiLayers,
  FiMessageSquare,
  FiShield,
  FiUsers,
  FiZap,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  Eyebrow,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTASection } from '@/components/ui/CTASection';
import { TeamSection } from './TeamSection';
import { RichText } from '@/components/ui/RichText';

const HeroStats = styled.div`
  margin-top: 38px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const HeroStatBox = styled.div`
  padding: 18px 20px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(251, 191, 36, 0.25);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  gap: 14px;

  strong {
    display: block;
    font-family: ${tokens.fonts.display};
    font-size: 1.5rem;
    color: ${tokens.colors.amber};
    line-height: 1.1;
  }

  small {
    display: block;
    color: ${tokens.colors.textOnDarkMuted};
    font-size: 0.82rem;
    margin-top: 2px;
  }
`;

const CultureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const CultureCard = styled(CardSurface)`
  padding: 30px;
  display: flex;
  align-items: flex-start;
  gap: 18px;
`;

const CultureIcon = styled.span`
  width: 48px;
  height: 48px;
  border-radius: 13px;
  background: ${tokens.colors.royalPurple};
  color: ${tokens.colors.amber};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const CULTURE_PILLARS = [
  {
    icon: <FiCode size={22} />,
    title: 'Designers & Engineers Pair From Day One',
    body: 'Brand strategists, UI/UX designers, and full-stack engineers collaborate on the same blueprint so **visual polish** and **technical performance** never fight each other.',
  },
  {
    icon: <FiShield size={22} />,
    title: 'Security, Speed & Accessibility Built In',
    body: 'We never bolt on **cybersecurity, mobile responsiveness**, or **clean SEO architecture** at the end—every project ships with disciplined engineering hygiene from line one.',
  },
  {
    icon: <FiBookOpen size={22} />,
    title: 'Practitioner-Led Tech Academy Culture',
    body: 'Our **Tech Academy instructors** are the same builders shipping real client platforms—bringing **real-world industry workflows** directly into every classroom and lab.',
  },
  {
    icon: <FiMessageSquare size={22} />,
    title: 'Clear, Honest Communication',
    body: 'No hiding behind confusing tech jargon. You get **direct access to your project leads**, structured staging demos, and **transparent milestone updates** every week.',
  },
];

export function TeamPageClient({ settings }: { settings: SiteSettings }) {
  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
              { label: 'Our Team' },
            ]}
          />
          <Eyebrow $onDark>Leadership &amp; Specialists</Eyebrow>
          <PageHeroTitle>
            Meet the Builders, Designers &amp; Strategists Behind Hartitudeh Tech
          </PageHeroTitle>
          <PageHeroSubtitle>
            A cohesive multidisciplinary squad across{' '}
            <strong>14 specialized technology divisions</strong>—combining{' '}
            <strong>software engineering, UI/UX branding, AI automation, cybersecurity, cloud DevOps, media production</strong>, and{' '}
            <strong>hands-on ICT education</strong>.
          </PageHeroSubtitle>

          <HeroStats>
            <HeroStatBox>
              <FiUsers size={22} color={tokens.colors.amber} />
              <div>
                <strong>30+</strong>
                <small>Professionals &amp; Specialists</small>
              </div>
            </HeroStatBox>
            <HeroStatBox>
              <FiLayers size={22} color={tokens.colors.amber} />
              <div>
                <strong>14</strong>
                <small>Integrated Tech Divisions</small>
              </div>
            </HeroStatBox>
            <HeroStatBox>
              <FiZap size={22} color={tokens.colors.amber} />
              <div>
                <strong>200+</strong>
                <small>Completed Client Projects</small>
              </div>
            </HeroStatBox>
            <HeroStatBox>
              <FiGlobe size={22} color={tokens.colors.amber} />
              <div>
                <strong>10+</strong>
                <small>Global Markets Served</small>
              </div>
            </HeroStatBox>
          </HeroStats>
        </Container>
      </PageHeroBand>

      <TeamSection tone="surface" />

      <Section $tone="white">
        <Container>
          <SectionHeading
            eyebrow="Studio Culture"
            title="How Our Team Delivers Consistently High Craft"
            subtitle="The shared operating principles that turn **complex requirements** into **clean, dependable outcomes**."
            align="center"
          />

          <CultureGrid>
            {CULTURE_PILLARS.map((item, idx) => (
              <CultureCard
                key={item.title}
                $interactive
                data-aos="fade-up"
                data-aos-delay={idx * 60}
              >
                <CultureIcon>{item.icon}</CultureIcon>
                <div>
                  <h3 style={{ fontSize: '1.22rem', color: tokens.colors.navy }}>
                    {item.title}
                  </h3>
                  <p
                    style={{
                      marginTop: 8,
                      color: tokens.colors.textMuted,
                      lineHeight: 1.72,
                      fontSize: '0.95rem',
                    }}
                  >
                    <RichText text={item.body} />
                  </p>
                </div>
              </CultureCard>
            ))}
          </CultureGrid>
        </Container>
      </Section>

      <CTASection
        eyebrow="Work With Our Team"
        title="Ready to Build With a Dedicated Technology Squad?"
        description="Whether you are launching a **product**, upgrading **IT infrastructure**, or exploring **collaborations and career opportunities** with **HARTITUDEH TECH SOLUTIONS**, we would love to hear from you."
        primaryHref="/request-a-quote"
        primaryLabel="Start a Project"
        secondaryHref="/contact"
        secondaryLabel="Contact / Join Our Network"
        whatsappNumber={settings.whatsappNumber}
        whatsappContext="Hello HARTITUDEH TECH SOLUTIONS, I visited your Team page and would like to connect."
      />
    </>
  );
}
