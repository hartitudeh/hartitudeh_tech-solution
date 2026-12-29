'use client';

import React from 'react';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiBookOpen,
  FiLayers,
  FiMonitor,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Course, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PrimaryButtonLink,
  SecondaryButtonLink,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const LayoutGrid = styled.div`
  display: grid;
  grid-template-columns: 1.45fr 0.85fr;
  gap: 36px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const ModuleCard = styled(CardSurface)`
  padding: 22px 24px;
`;

export function CourseDetailClient({
  course,
  settings,
}: {
  course: Course;
  settings: SiteSettings;
}) {
  const registerHref = `/academy/register?course=${encodeURIComponent(course.slug)}`;

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Tech Academy', href: '/academy' },
              { label: course.title },
            ]}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Chip
              label={course.level}
              sx={{
                backgroundColor: 'rgba(20, 184, 166, 0.2)',
                color: tokens.colors.teal,
              }}
            />
            <Chip
              label={course.deliveryMode}
              sx={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                color: tokens.colors.white,
              }}
            />
          </div>
          <PageHeroTitle>{course.title}</PageHeroTitle>
          <PageHeroSubtitle>
            <RichText text={course.summary} onDark />
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="white">
        <Container>
          <LayoutGrid>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', color: tokens.colors.navy, marginBottom: 12 }}>
                  Course Overview
                </h2>
                <p style={{ color: tokens.colors.textMuted, lineHeight: 1.78 }}>
                  <RichText text={course.description} />
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 14 }}>
                  What You Will Learn
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 11 }}>
                  {course.outcomes.map((o) => (
                    <li key={o} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <FiCheckCircle
                        size={18}
                        color={tokens.colors.teal}
                        style={{ marginTop: 4, flexShrink: 0 }}
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 14 }}>
                  Curriculum &amp; Modules
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {course.curriculum.map((mod) => (
                    <ModuleCard key={mod.title}>
                      <span
                        style={{
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: tokens.colors.electricBlue,
                        }}
                      >
                        {mod.weekOrUnit}
                      </span>
                      <h3 style={{ fontSize: '1.12rem', color: tokens.colors.navy, marginTop: 4 }}>
                        {mod.title}
                      </h3>
                      <ul style={{ margin: '10px 0 0', paddingLeft: 20, color: tokens.colors.textMuted }}>
                        {mod.topics.map((t) => (
                          <li key={t} style={{ marginBottom: 4 }}>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </ModuleCard>
                  ))}
                </div>
              </div>

              <div>
                <h2 style={{ fontSize: '1.4rem', color: tokens.colors.navy, marginBottom: 12 }}>
                  Prerequisites &amp; Required Tools
                </h2>
                <CardSurface style={{ padding: 22 }}>
                  <p style={{ color: tokens.colors.textPrimary, marginBottom: 14 }}>
                    <strong>Prerequisites:</strong> {course.prerequisites}
                  </p>
                  <strong style={{ display: 'block', color: tokens.colors.navy, marginBottom: 8 }}>
                    Recommended Tools:
                  </strong>
                  <ul style={{ margin: 0, paddingLeft: 20, color: tokens.colors.textMuted }}>
                    {course.requiredTools.map((tool) => (
                      <li key={tool} style={{ marginBottom: 4 }}>
                        {tool}
                      </li>
                    ))}
                  </ul>
                </CardSurface>
              </div>

              {course.faqs.length > 0 && (
                <div>
                  <h2 style={{ fontSize: '1.4rem', color: tokens.colors.navy, marginBottom: 14 }}>
                    Course FAQs
                  </h2>
                  <FAQAccordion items={course.faqs} />
                </div>
              )}
            </div>

            <CardSurface style={{ padding: 28, position: 'sticky', top: 104 }}>
              <h3 style={{ fontSize: '1.2rem', color: tokens.colors.navy, marginBottom: 18 }}>
                Programme Snapshot
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.93rem' }}>
                <div style={{ display: 'flex', gap: 10 }}>
                  <FiLayers size={18} color={tokens.colors.electricBlue} />
                  <div>
                    <small style={{ display: 'block', color: tokens.colors.textMuted }}>Level</small>
                    <strong>{course.level}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <FiClock size={18} color={tokens.colors.electricBlue} />
                  <div>
                    <small style={{ display: 'block', color: tokens.colors.textMuted }}>Duration</small>
                    <strong>{course.duration}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <FiMonitor size={18} color={tokens.colors.electricBlue} />
                  <div>
                    <small style={{ display: 'block', color: tokens.colors.textMuted }}>Delivery Mode</small>
                    <strong>{course.deliveryMode}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <FiBookOpen size={18} color={tokens.colors.electricBlue} />
                  <div>
                    <small style={{ display: 'block', color: tokens.colors.textMuted }}>Format</small>
                    <strong>{course.format}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <FiCalendar size={18} color={tokens.colors.tealDark} />
                  <div>
                    <small style={{ display: 'block', color: tokens.colors.textMuted }}>Next Intake</small>
                    <strong>{course.intake}</strong>
                  </div>
                </div>
                <div
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    background: tokens.colors.surface,
                    border: `1px solid ${tokens.colors.border}`,
                  }}
                >
                  <small style={{ display: 'block', color: tokens.colors.textMuted }}>
                    Approved Fee Status
                  </small>
                  <strong style={{ color: tokens.colors.navy }}>{course.fee}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 }}>
                <PrimaryButtonLink href={registerHref} style={{ width: '100%' }}>
                  Register Interest <FiArrowRight size={16} />
                </PrimaryButtonLink>
                <SecondaryButtonLink href="/academy" style={{ width: '100%' }}>
                  Compare All Courses
                </SecondaryButtonLink>
              </div>
            </CardSurface>
          </LayoutGrid>
        </Container>
      </Section>

      <CTASection
        eyebrow="Enrol in Tech Academy"
        title={`Interested in ${course.title}?`}
        description="Submit the registration interest form and our Academy coordinator will contact you with confirmed schedule and fee details."
        primaryHref={registerHref}
        primaryLabel="Register Interest Now"
        whatsappNumber={settings.whatsappNumber}
        whatsappContext={`Hello HARTITUDEH Tech Academy, I am interested in the ${course.title} course.`}
      />
    </>
  );
}
