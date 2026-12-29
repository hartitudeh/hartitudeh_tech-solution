'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiX } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Project, ProjectMedia, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PlaceholderNotice,
  PrimaryButtonLink,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const CaseGrid = styled.div`
  display: grid;
  grid-template-columns: 1.45fr 0.85fr;
  gap: 36px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const MediaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 24px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const GalleryThumb = styled.button`
  padding: 0;
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.md};
  overflow: hidden;
  cursor: pointer;
  background: ${tokens.colors.white};
  text-align: left;

  &:hover img {
    transform: scale(1.03);
  }
`;

export function ProjectDetailClient({
  project,
  related,
  settings,
}: {
  project: Project;
  related: Project[];
  settings: SiteSettings;
}) {
  const [activeMedia, setActiveMedia] = useState<ProjectMedia | null>(null);

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Portfolio', href: '/portfolio' },
              { label: project.title },
            ]}
          />
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip
              label={project.category}
              sx={{
                backgroundColor: 'rgba(20, 184, 166, 0.18)',
                color: tokens.colors.teal,
              }}
            />
            {project.isSamplePlaceholder && (
              <PlaceholderNotice>
                {project.clientLabel}
              </PlaceholderNotice>
            )}
          </div>
          <PageHeroTitle>{project.title}</PageHeroTitle>
          <PageHeroSubtitle>
            <RichText text={project.summary} onDark />
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="white">
        <Container>
          <div
            style={{
              position: 'relative',
              aspectRatio: '16 / 9',
              borderRadius: tokens.radii.xl,
              overflow: 'hidden',
              border: `1px solid ${tokens.colors.border}`,
              boxShadow: tokens.shadows.md,
              marginBottom: 42,
            }}
          >
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              priority
              sizes="100vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <CaseGrid>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 10 }}>
                  Project Context
                </h2>
                <p style={{ color: tokens.colors.textMuted, lineHeight: 1.78 }}>
                  <RichText text={project.context} />
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 10 }}>
                  The Challenge
                </h2>
                <p style={{ color: tokens.colors.textMuted, lineHeight: 1.78 }}>
                  <RichText text={project.challenge} />
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 10 }}>
                  Our Approach
                </h2>
                <p style={{ color: tokens.colors.textMuted, lineHeight: 1.78 }}>
                  <RichText text={project.approach} />
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.45rem', color: tokens.colors.navy, marginBottom: 10 }}>
                  Outcomes &amp; Verification Notes
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {project.outcomes.map((o) => (
                    <li
                      key={o}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 10,
                        color: tokens.colors.textPrimary,
                      }}
                    >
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

              {project.media.length > 0 && (
                <div>
                  <h2 style={{ fontSize: '1.35rem', color: tokens.colors.navy }}>
                    Project Visuals (Click to Expand)
                  </h2>
                  <MediaGrid>
                    {project.media.map((m) => (
                      <GalleryThumb
                        key={m.url}
                        type="button"
                        onClick={() => setActiveMedia(m)}
                      >
                        <div style={{ position: 'relative', aspectRatio: '16 / 10' }}>
                          <Image
                            src={m.url}
                            alt={m.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 35vw"
                            style={{ objectFit: 'cover', transition: 'transform 260ms ease' }}
                          />
                        </div>
                        {m.caption && (
                          <div style={{ padding: '10px 14px', fontSize: '0.84rem', color: tokens.colors.textMuted }}>
                            {m.caption}
                          </div>
                        )}
                      </GalleryThumb>
                    ))}
                  </MediaGrid>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <CardSurface style={{ padding: 28, position: 'sticky', top: 104 }}>
              <h3 style={{ fontSize: '1.15rem', color: tokens.colors.navy }}>
                Key Deliverables
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {project.deliverables.map((d) => (
                  <li
                    key={d}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 9,
                      fontSize: '0.93rem',
                      color: tokens.colors.textPrimary,
                    }}
                  >
                    <FiCheckCircle
                      size={16}
                      color={tokens.colors.electricBlue}
                      style={{ marginTop: 4, flexShrink: 0 }}
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <PrimaryButtonLink
                href={`/request-a-quote?service=${encodeURIComponent(
                  project.category === 'Web'
                    ? 'Web Development & Design'
                    : project.category === 'Branding' || project.category === 'Graphics'
                    ? 'Graphics Design & Branding'
                    : project.category === 'Video'
                    ? 'Video Production & Multimedia'
                    : project.category === 'Print'
                    ? 'Graphics Design & Branding'
                    : 'IT Consultancy & Support'
                )}`}
                style={{ width: '100%' }}
              >
                Request a Similar Project <FiArrowRight size={16} />
              </PrimaryButtonLink>

              <Link
                href="/portfolio"
                style={{
                  marginTop: 14,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: tokens.colors.textMuted,
                }}
              >
                <FiArrowLeft size={15} /> Back to Portfolio
              </Link>
            </CardSurface>
          </CaseGrid>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section $tone="surface" $compact>
          <Container>
            <h2 style={{ fontSize: '1.5rem', color: tokens.colors.navy, marginBottom: 24 }}>
              More From Our Showcase
            </h2>
            <MediaGrid style={{ marginTop: 0 }}>
              {related.map((item) => (
                <CardSurface key={item.id} $interactive style={{ padding: 22 }}>
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      backgroundColor: tokens.colors.electricBlueSoft,
                      color: tokens.colors.electricBlue,
                      mb: 1.5,
                    }}
                  />
                  <h3 style={{ fontSize: '1.12rem', color: tokens.colors.navy }}>
                    {item.title}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                    <RichText text={item.summary} />
                  </p>
                  <Link
                    href={`/portfolio/${item.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 14,
                      color: tokens.colors.electricBlue,
                      fontWeight: 600,
                    }}
                  >
                    View Case Study <FiArrowRight size={15} />
                  </Link>
                </CardSurface>
              ))}
            </MediaGrid>
          </Container>
        </Section>
      )}

      <Dialog
        open={Boolean(activeMedia)}
        onClose={() => setActiveMedia(null)}
        maxWidth="md"
        fullWidth
      >
        {activeMedia && (
          <div style={{ position: 'relative', background: tokens.colors.navyDark }}>
            <IconButton
              aria-label="Close lightbox"
              onClick={() => setActiveMedia(null)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                backgroundColor: 'rgba(11,22,48,0.8)',
                color: '#fff',
              }}
            >
              <FiX size={20} />
            </IconButton>
            <div style={{ position: 'relative', aspectRatio: '16 / 10' }}>
              <Image
                src={activeMedia.url}
                alt={activeMedia.alt}
                fill
                sizes="90vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            {activeMedia.caption && (
              <div style={{ padding: 16, color: '#fff', background: tokens.colors.navy }}>
                {activeMedia.caption}
              </div>
            )}
          </div>
        )}
      </Dialog>

      <CTASection whatsappNumber={settings.whatsappNumber} />
    </>
  );
}
