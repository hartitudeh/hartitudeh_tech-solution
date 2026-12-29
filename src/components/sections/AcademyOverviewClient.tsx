'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import {
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiMonitor,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Course, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  Eyebrow,
  OutlineLightButtonLink,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PrimaryButtonLink,
  SecondaryButtonLink,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const CourseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const CourseCard = styled(CardSurface)`
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const MetaList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 14px;
  border-radius: ${tokens.radii.md};
  background: ${tokens.colors.surface};
  font-size: 0.84rem;
  color: ${tokens.colors.textPrimary};

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
`;

const PillarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

export function AcademyOverviewClient({
  courses,
  settings,
}: {
  courses: Course[];
  settings: SiteSettings;
}) {
  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tech Academy' }]} />
          <Eyebrow $onDark>HARTITUDEH Tech Academy</Eyebrow>
          <PageHeroTitle>
            Practical Digital Skills Training Built Around Real Projects
          </PageHeroTitle>
          <PageHeroSubtitle>
            Structured, <strong>beginner-friendly courses</strong> in{' '}
            <strong>coding &amp; web development</strong>,{' '}
            <strong>graphics design</strong>, <strong>video editing</strong>,{' '}
            <strong>Microsoft Office</strong>, and <strong>brand packaging</strong>—available
            in <strong>Ajah, Lagos</strong> and <strong>live online</strong>.
          </PageHeroSubtitle>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
            <PrimaryButtonLink href="/academy/register">
              Register Course Interest <FiArrowRight size={17} />
            </PrimaryButtonLink>
            <OutlineLightButtonLink href="#courses">
              Browse Course Catalogue
            </OutlineLightButtonLink>
          </div>
        </Container>
      </PageHeroBand>

      <Section $tone="white" $compact>
        <Container>
          <SectionHeading
            eyebrow="Who It’s For"
            title="Approachable Training for Beginners, Students & Teams"
            subtitle="No intimidating jargon and no unrealistic guarantees—just clear instruction, hands-on practice, and honest guidance."
          />
          <PillarGrid>
            {[
              {
                title: 'Students & Career Starters',
                desc: 'Build **practical foundations** in **coding**, **graphic design**, or **video editing** through guided real-world project exercises.',
              },
              {
                title: 'Entrepreneurs & Creators',
                desc: 'Master **hands-on digital tools** to manage your own **brand visuals**, office workflows, or **social content editing**.',
              },
              {
                title: 'Organisational & Church Media Teams',
                desc: 'Upskill **administrative and creative teams** through tailored **group workshops** in Ajah, Lagos or live online.',
              },
            ].map((item, idx) => (
              <CardSurface key={item.title} style={{ padding: 24 }} data-aos="fade-up" data-aos-delay={idx * 60}>
                <FiCheckCircle size={20} color={tokens.colors.teal} />
                <h3 style={{ fontSize: '1.12rem', color: tokens.colors.navy, marginTop: 10 }}>
                  {item.title}
                </h3>
                <p style={{ marginTop: 8, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                  <RichText text={item.desc} />
                </p>
              </CardSurface>
            ))}
          </PillarGrid>
        </Container>
      </Section>

      <Section $tone="surface" id="courses">
        <Container>
          <SectionHeading
            eyebrow="Course Catalogue"
            title="Explore Our Practical Programmes"
            subtitle="Select any course to inspect its modules, prerequisites, required tools, and FAQs."
          />

          <CourseGrid>
            {courses.map((course, idx) => (
              <CourseCard
                key={course.id}
                $interactive
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 60, 180)}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
                  <Image
                    src={course.coverImage}
                    alt={course.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <Chip
                      label={course.level}
                      size="small"
                      sx={{
                        backgroundColor: tokens.colors.electricBlueSoft,
                        color: tokens.colors.electricBlue,
                      }}
                    />
                    <Chip
                      label={course.deliveryMode}
                      size="small"
                      sx={{
                        backgroundColor: tokens.colors.tealSoft,
                        color: tokens.colors.tealDark,
                      }}
                    />
                  </div>

                  <h3 style={{ fontSize: '1.3rem', color: tokens.colors.navy }}>
                    {course.title}
                  </h3>
                  <p style={{ fontSize: '0.94rem', color: tokens.colors.textMuted, lineHeight: 1.68 }}>
                    <RichText text={course.summary} />
                  </p>

                  <MetaList>
                    <span>
                      <FiClock size={15} color={tokens.colors.electricBlue} /> {course.duration}
                    </span>
                    <span>
                      <FiMonitor size={15} color={tokens.colors.electricBlue} /> {course.deliveryMode}
                    </span>
                    <span>
                      <FiCalendar size={15} color={tokens.colors.tealDark} /> {course.intake}
                    </span>
                    <span>
                      <FiUsers size={15} color={tokens.colors.tealDark} /> {course.fee}
                    </span>
                  </MetaList>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto', paddingTop: 6 }}>
                    <PrimaryButtonLink
                      href={`/academy/register?course=${encodeURIComponent(course.slug)}`}
                      style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                    >
                      Register Interest <FiArrowRight size={15} />
                    </PrimaryButtonLink>
                    <SecondaryButtonLink
                      href={`/academy/courses/${course.slug}`}
                      style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                    >
                      View Curriculum
                    </SecondaryButtonLink>
                  </div>
                </div>
              </CourseCard>
            ))}
          </CourseGrid>

          <p
            style={{
              marginTop: 28,
              fontSize: '0.86rem',
              color: tokens.colors.textMuted,
              textAlign: 'center',
            }}
          >
            Note: Tuition fees, cohort start dates, and any programme completion letters
            are confirmed officially by HARTITUDEH TECH SOLUTIONS upon enquiry.
          </p>
        </Container>
      </Section>

      <CTASection
        eyebrow="Join the Next Cohort"
        title="Ready to Build Practical Digital Skills?"
        description="Submit your course interest and our Tech Academy coordinator will share the next intake schedule and enrolment guidance."
        primaryHref="/academy/register"
        primaryLabel="Register Course Interest"
        secondaryHref="/contact"
        secondaryLabel="Ask a Question"
        whatsappNumber={settings.whatsappNumber}
        whatsappContext="Hello HARTITUDEH Tech Academy, I would like information on upcoming courses and intake schedules."
      />
    </>
  );
}
