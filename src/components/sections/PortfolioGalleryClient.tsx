'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import { FiArrowRight, FiMaximize2, FiX } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { PortfolioCategory, Project, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  Eyebrow,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PlaceholderNotice,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 34px;
`;

const FilterButton = styled.button<{ $active: boolean }>`
  padding: 9px 18px;
  border-radius: ${tokens.radii.pill};
  border: 1.5px solid
    ${({ $active }) => ($active ? tokens.colors.electricBlue : tokens.colors.borderStrong)};
  background-color: ${({ $active }) =>
    $active ? tokens.colors.electricBlue : tokens.colors.white};
  color: ${({ $active }) => ($active ? tokens.colors.white : tokens.colors.navy)};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 160ms ease;

  &:hover {
    border-color: ${tokens.colors.electricBlue};
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(CardSurface)`
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const MediaFrame = styled.div`
  position: relative;
  aspect-ratio: 16 / 10;
  background: ${tokens.colors.navy};
  overflow: hidden;

  img {
    object-fit: cover;
    transition: transform 320ms ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.04);
  }
`;

const ZoomTrigger = styled.button`
  position: absolute;
  right: 12px;
  bottom: 12px;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(11, 22, 48, 0.78);
  color: ${tokens.colors.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 150ms ease;

  &:hover {
    background: ${tokens.colors.electricBlue};
  }
`;

const CardBody = styled.div`
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 11px;
  flex: 1;
`;

const CATEGORIES: Array<'All' | PortfolioCategory> = [
  'All',
  'Web',
  'Branding',
  'Graphics',
  'Video',
  'Print',
  'Other',
];

export function PortfolioGalleryClient({
  projects,
  settings,
}: {
  projects: Project[];
  settings: SiteSettings;
}) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]} />
          <Eyebrow $onDark>Our Work</Eyebrow>
          <PageHeroTitle>Portfolio &amp; Case Study Showcase</PageHeroTitle>
          <PageHeroSubtitle>
            Filter by discipline to explore how we engineer{' '}
            <strong>custom web &amp; mobile software</strong>,{' '}
            <strong>corporate brand identities</strong>,{' '}
            <strong>motion graphics</strong>, <strong>commercial printing</strong>, and{' '}
            <strong>digital transformation strategies</strong>.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <FilterBar role="tablist" aria-label="Filter portfolio by category">
            {CATEGORIES.map((cat) => (
              <FilterButton
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                $active={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </FilterButton>
            ))}
          </FilterBar>

          {filtered.length === 0 ? (
            <CardSurface style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ color: tokens.colors.textMuted }}>
                No published projects in the <strong>{selectedCategory}</strong> category yet.
              </p>
            </CardSurface>
          ) : (
            <GalleryGrid>
              {filtered.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  $interactive
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 55, 220)}
                >
                  <MediaFrame>
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <ZoomTrigger
                      type="button"
                      aria-label={`Preview image for ${project.title}`}
                      onClick={() => setLightboxProject(project)}
                    >
                      <FiMaximize2 size={15} />
                    </ZoomTrigger>
                  </MediaFrame>

                  <CardBody>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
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
                    <h2 style={{ fontSize: '1.18rem', color: tokens.colors.navy }}>
                      {project.title}
                    </h2>
                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: tokens.colors.textMuted,
                        lineHeight: 1.65,
                        flex: 1,
                      }}
                    >
                      <RichText text={project.summary} />
                    </p>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        color: tokens.colors.electricBlue,
                        marginTop: 6,
                      }}
                    >
                      Read Case Study <FiArrowRight size={15} />
                    </Link>
                  </CardBody>
                </ProjectCard>
              ))}
            </GalleryGrid>
          )}
        </Container>
      </Section>

      {/* Accessible MUI Image Lightbox */}
      <Dialog
        open={Boolean(lightboxProject)}
        onClose={() => setLightboxProject(null)}
        maxWidth="md"
        fullWidth
        aria-label="Project image preview"
      >
        {lightboxProject && (
          <div style={{ position: 'relative', background: tokens.colors.navyDark }}>
            <IconButton
              aria-label="Close image preview"
              onClick={() => setLightboxProject(null)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                backgroundColor: 'rgba(11, 22, 48, 0.8)',
                color: '#fff',
                '&:hover': { backgroundColor: tokens.colors.electricBlue },
              }}
            >
              <FiX size={20} />
            </IconButton>
            <div style={{ position: 'relative', aspectRatio: '16 / 10', width: '100%' }}>
              <Image
                src={lightboxProject.coverImage}
                alt={lightboxProject.title}
                fill
                sizes="90vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div
              style={{
                padding: '18px 24px',
                background: tokens.colors.navy,
                color: tokens.colors.white,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <strong style={{ display: 'block', fontSize: '1.05rem' }}>
                  {lightboxProject.title}
                </strong>
                <small style={{ color: tokens.colors.textOnDarkMuted }}>
                  {lightboxProject.category} &bull; {lightboxProject.clientLabel}
                </small>
              </div>
              <Link
                href={`/portfolio/${lightboxProject.slug}`}
                onClick={() => setLightboxProject(null)}
                style={{
                  color: tokens.colors.teal,
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                Open Full Case Study <FiArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </Dialog>

      <CTASection
        title="Want to build something tailored to your brand?"
        description="Share your goals with our team and we will map a clear plan across web, design, video, or print."
        whatsappNumber={settings.whatsappNumber}
      />
    </>
  );
}
