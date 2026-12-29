'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import {
  FiAlertCircle,
  FiArrowRight,
  FiCheckCircle,
  FiInfo,
  FiMessageCircle,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Project, Service, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  Eyebrow,
  OutlineLightButtonLink,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PlaceholderNotice,
  PrimaryButtonLink,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.9fr;
  gap: 44px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const HeroPhoto = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: ${tokens.radii.xl};
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: ${tokens.shadows.lg};

  img {
    object-fit: cover;
  }
`;

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const CheckList = styled.ul`
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;

  li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 0.96rem;
    color: ${tokens.colors.textPrimary};
    line-height: 1.6;

    svg {
      margin-top: 4px;
      flex-shrink: 0;
    }
  }
`;

const ProcessRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled(CardSurface)`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const StepBadge = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: ${tokens.colors.navy};
  color: ${tokens.colors.teal};
  font-family: ${tokens.fonts.heading};
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export function ServiceDetailClient({
  service,
  relatedProjects,
  settings,
}: {
  service: Service;
  relatedProjects: Project[];
  settings: SiteSettings;
}) {
  const quoteHref = `/request-a-quote?service=${encodeURIComponent(
    service.quoteServiceKey
  )}`;

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Services', href: '/services' },
              { label: service.title },
            ]}
          />
          <HeroGrid>
            <div>
              <Eyebrow $onDark>{service.shortTitle}</Eyebrow>
              <PageHeroTitle>{service.title}</PageHeroTitle>
              <PageHeroSubtitle>
                <RichText text={service.tagline} onDark />
              </PageHeroSubtitle>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                <PrimaryButtonLink href={quoteHref}>
                  {service.primaryCtaLabel} <FiArrowRight size={17} />
                </PrimaryButtonLink>
                <OutlineLightButtonLink
                  href={buildWhatsAppUrl(
                    settings.whatsappNumber,
                    `Hello HARTITUDEH TECH SOLUTIONS, I would like to discuss ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiMessageCircle size={17} /> Discuss on WhatsApp
                </OutlineLightButtonLink>
              </div>
            </div>

            <HeroPhoto>
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
            </HeroPhoto>
          </HeroGrid>
        </Container>
      </PageHeroBand>

      {/* Problem & Approach */}
      <Section $tone="white">
        <Container>
          <TwoCol>
            <CardSurface style={{ padding: 30 }} data-aos="fade-up">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <FiAlertCircle size={20} color={tokens.colors.electricBlue} />
                <h2 style={{ fontSize: '1.3rem', color: tokens.colors.navy }}>
                  The Challenge We Solve
                </h2>
              </div>
              <p style={{ color: tokens.colors.textMuted, lineHeight: 1.75 }}>
                <RichText text={service.customerProblem} />
              </p>
            </CardSurface>

            <CardSurface style={{ padding: 30 }} data-aos="fade-up" data-aos-delay="80">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <FiCheckCircle size={20} color={tokens.colors.teal} />
                <h2 style={{ fontSize: '1.3rem', color: tokens.colors.navy }}>
                  Our Approach
                </h2>
              </div>
              <p style={{ color: tokens.colors.textMuted, lineHeight: 1.75 }}>
                <RichText text={service.content} />
              </p>
            </CardSurface>
          </TwoCol>
        </Container>
      </Section>

      {/* Capabilities, Deliverables & Exclusions */}
      <Section $tone="surface">
        <Container>
          <SectionHeading
            eyebrow="Scope & Deliverables"
            title="What Is Included — Clearly Defined"
            subtitle="Pricing is determined transparently based on your exact project scope. Request a quote to receive a clear breakdown."
          />

          <TwoCol>
            <CardSurface style={{ padding: 30 }} data-aos="fade-up">
              <h3 style={{ fontSize: '1.22rem', color: tokens.colors.navy }}>
                Core Capabilities
              </h3>
              <CheckList>
                {service.capabilities.map((cap) => (
                  <li key={cap}>
                    <FiCheckCircle size={17} color={tokens.colors.electricBlue} />
                    <span>{cap}</span>
                  </li>
                ))}
              </CheckList>
            </CardSurface>

            <CardSurface style={{ padding: 30 }} data-aos="fade-up" data-aos-delay="80">
              <h3 style={{ fontSize: '1.22rem', color: tokens.colors.navy }}>
                Expected Deliverables
              </h3>
              <CheckList>
                {service.deliverables.map((del) => (
                  <li key={del}>
                    <FiCheckCircle size={17} color={tokens.colors.teal} />
                    <span>{del}</span>
                  </li>
                ))}
              </CheckList>
            </CardSurface>
          </TwoCol>

          {service.exclusions.length > 0 && (
            <CardSurface
              style={{
                marginTop: 24,
                padding: 24,
                background: '#F8FAFC',
                borderColor: tokens.colors.borderStrong,
              }}
              data-aos="fade-up"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <FiInfo size={18} color={tokens.colors.navy} />
                <strong style={{ color: tokens.colors.navy }}>
                  Scope Dependencies &amp; Notes
                </strong>
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  color: tokens.colors.textMuted,
                  fontSize: '0.93rem',
                  lineHeight: 1.7,
                }}
              >
                {service.exclusions.map((ex) => (
                  <li key={ex}>{ex}</li>
                ))}
              </ul>
            </CardSurface>
          )}
        </Container>
      </Section>

      {/* Process */}
      <Section $tone="white">
        <Container>
          <SectionHeading
            eyebrow="Workflow"
            title={`How We Deliver ${service.shortTitle} Projects`}
          />
          <ProcessRow>
            {service.process.map((step, idx) => (
              <StepCard key={step.title} data-aos="fade-up" data-aos-delay={idx * 65}>
                <StepBadge>0{step.stepNumber}</StepBadge>
                <h3 style={{ fontSize: '1.08rem', color: tokens.colors.navy }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                  <RichText text={step.description} />
                </p>
              </StepCard>
            ))}
          </ProcessRow>
        </Container>
      </Section>

      {/* Related Portfolio */}
      {relatedProjects.length > 0 && (
        <Section $tone="surface">
          <Container>
            <SectionHeading
              eyebrow="Related Examples"
              title="Relevant Portfolio Showcases"
              actionHref="/portfolio"
              actionLabel="Browse All Work"
            />
            <RelatedGrid>
              {relatedProjects.map((project) => (
                <CardSurface
                  key={project.id}
                  $interactive
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ position: 'relative', aspectRatio: '16 / 10' }}>
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <Chip
                        label={project.category}
                        size="small"
                        sx={{
                          backgroundColor: tokens.colors.electricBlueSoft,
                          color: tokens.colors.electricBlue,
                        }}
                      />
                      {project.isSamplePlaceholder && (
                        <PlaceholderNotice>Sample Showcase</PlaceholderNotice>
                      )}
                    </div>
                    <h3 style={{ fontSize: '1.16rem', color: tokens.colors.navy }}>
                      {project.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                      <RichText text={project.summary} />
                    </p>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      style={{
                        color: tokens.colors.electricBlue,
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        marginTop: 4,
                      }}
                    >
                      View Case Study <FiArrowRight size={15} />
                    </Link>
                  </div>
                </CardSurface>
              ))}
            </RelatedGrid>
          </Container>
        </Section>
      )}

      {/* FAQs — matches the landing page FAQ presentation */}
      {service.faqs.length > 0 && (
        <Section $tone="surface">
          <Container>
            <SectionHeading
              eyebrow="Got Questions?"
              title="Frequently Asked Questions"
              align="center"
            />
            <div style={{ maxWidth: 780, margin: '0 auto' }} data-aos="fade-up">
              <FAQAccordion items={service.faqs} />
            </div>
          </Container>
        </Section>
      )}

      <CTASection
        eyebrow="Ready to Begin?"
        title={`Let’s Scope Your ${service.title} Project`}
        description="Share your requirements through our quote form—this service will be preselected for you automatically."
        primaryHref={quoteHref}
        primaryLabel={service.primaryCtaLabel}
        whatsappNumber={settings.whatsappNumber}
        whatsappContext={`Hello HARTITUDEH TECH SOLUTIONS, I would like a quote for ${service.title}.`}
      />
    </>
  );
}
