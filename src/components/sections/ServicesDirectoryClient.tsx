'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { FiArrowRight, FiCheck, FiSearch } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Service, ServiceCategory, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  Eyebrow,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  PrimaryButtonLink,
  SecondaryButtonLink,
  Section,
  ServiceIcon,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const ControlsWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
`;

const FilterPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const FilterPill = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: ${tokens.radii.pill};
  border: 1.5px solid
    ${({ $active }) => ($active ? tokens.colors.royalPurple : tokens.colors.borderStrong)};
  background: ${({ $active }) =>
    $active ? tokens.colors.royalPurple : tokens.colors.white};
  color: ${({ $active }) => ($active ? tokens.colors.white : tokens.colors.navy)};
  font-weight: 600;
  font-size: 0.86rem;
  cursor: pointer;
  transition: all 160ms ease;

  &:hover {
    border-color: ${tokens.colors.gold};
  }
`;

const ServiceStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const DirectoryCard = styled(CardSurface)`
  overflow: hidden;
  display: grid;
  grid-template-columns: 0.78fr 1.35fr;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const MediaCol = styled.div`
  position: relative;
  min-height: 260px;
  background: ${tokens.colors.navyDeep};

  img {
    object-fit: cover;
  }
`;

const NumberBadge = styled.span`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  padding: 6px 12px;
  border-radius: ${tokens.radii.pill};
  background: rgba(25, 1, 59, 0.88);
  border: 1px solid rgba(251, 191, 36, 0.45);
  color: ${tokens.colors.amber};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
`;

const BodyCol = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 22px;
  }
`;

const CapGrid = styled.ul`
  list-style: none;
  margin: 6px 0 8px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 18px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }

  li {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 0.89rem;
    color: ${tokens.colors.textPrimary};
    font-weight: 500;

    svg {
      color: ${tokens.colors.gold};
      margin-top: 3px;
      flex-shrink: 0;
    }
  }
`;

const CardActions = styled.div`
  margin-top: auto;
  padding-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const SERVICE_GROUPS: Record<string, string[]> = {
  All: [],
  'Engineering & Apps': [
    'web-development',
    'software-development',
    'mobile-app-development',
    'ecommerce-business-tech',
  ],
  'Design, Print, Video & Marketing': [
    'graphics-branding',
    'printing',
    'video-editing',
    'digital-marketing',
  ],
  'AI, Data & Cloud': ['ai-automation', 'data-analytics', 'cloud-devops'],
  'Security & Infrastructure': [
    'cybersecurity',
    'networking-infrastructure',
    'tech-consultancy',
  ],
  'Training & Education': ['computer-training'],
};

export function ServicesDirectoryClient({
  categories,
  services,
  settings,
}: {
  categories: ServiceCategory[];
  services: Service[];
  settings: SiteSettings;
}) {
  void categories;
  const [group, setGroup] = useState('All');
  const [search, setSearch] = useState('');

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((svc) => {
      const inGroup =
        group === 'All' || (SERVICE_GROUPS[group] || []).includes(svc.slug);
      if (!inGroup) return false;
      if (!q) return true;
      return (
        svc.title.toLowerCase().includes(q) ||
        svc.intro.toLowerCase().includes(q) ||
        svc.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [services, group, search]);

  const totalCapabilities = useMemo(
    () => services.reduce((acc, s) => acc + s.capabilities.length, 0),
    [services]
  );

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
          <Eyebrow $onDark>
            {services.length} Service Divisions &bull; {totalCapabilities}+ Solutions
          </Eyebrow>
          <PageHeroTitle>
            Complete End-to-End Technology, Creative &amp; Enterprise Services
          </PageHeroTitle>
          <PageHeroSubtitle>
            From <strong>web, software &amp; mobile engineering</strong> to{' '}
            <strong>AI automation, cybersecurity, cloud DevOps, networking, data analytics, digital marketing, video production, commercial &amp; document printing (with Ikota doorstep delivery)</strong>, and{' '}
            <strong>ICT training</strong>—every solution is scoped transparently around your goals.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <ControlsWrap>
            <FilterPills role="tablist" aria-label="Filter services by practice group">
              {Object.keys(SERVICE_GROUPS).map((g) => (
                <FilterPill
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={group === g}
                  $active={group === g}
                  onClick={() => setGroup(g)}
                >
                  {g}
                </FilterPill>
              ))}
            </FilterPills>

            <div style={{ width: '100%', maxWidth: 340 }}>
              <TextField
                size="small"
                placeholder="Search any service (e.g. Printing, Roll-Up, POS, AI, CCTV)..."
                aria-label="Search services and capabilities"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <FiSearch size={17} color={tokens.colors.textMuted} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>
          </ControlsWrap>

          {filteredServices.length === 0 ? (
            <CardSurface style={{ padding: 44, textAlign: 'center' }}>
              <p style={{ color: tokens.colors.textMuted }}>
                No matching service found for <strong>&ldquo;{search}&rdquo;</strong>. Try
                clearing your search or switching groups.
              </p>
            </CardSurface>
          ) : (
            <ServiceStack>
              {filteredServices.map((svc, idx) => (
                <DirectoryCard
                  key={svc.id}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 35, 140)}
                >
                  <MediaCol>
                    <NumberBadge>
                      {String(svc.sortOrder).padStart(2, '0')}
                    </NumberBadge>
                    <Image
                      src={svc.heroImage}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 35vw"
                    />
                  </MediaCol>
                  <BodyCol>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: 10,
                            background: tokens.colors.goldSoft,
                            color: tokens.colors.gold,
                            border: `1px solid ${tokens.colors.goldBorder}`,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <ServiceIcon iconKey={svc.iconKey} size={20} />
                        </span>
                        <h2 style={{ fontSize: '1.48rem', color: tokens.colors.navy }}>
                          {svc.title}
                        </h2>
                      </div>
                      <Chip
                        label={`${svc.capabilities.length} Capabilities`}
                        size="small"
                        sx={{
                          backgroundColor: tokens.colors.electricBlueSoft,
                          color: tokens.colors.royalPurple,
                        }}
                      />
                    </div>

                    <p style={{ color: tokens.colors.textMuted, lineHeight: 1.72 }}>
                      <RichText text={svc.intro} />
                    </p>

                    <CapGrid>
                      {svc.capabilities.map((cap) => (
                        <li key={cap}>
                          <FiCheck size={16} aria-hidden="true" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </CapGrid>

                    <CardActions>
                      <PrimaryButtonLink
                        href={`/request-a-quote?service=${encodeURIComponent(
                          svc.quoteServiceKey
                        )}`}
                      >
                        {svc.primaryCtaLabel} <FiArrowRight size={16} />
                      </PrimaryButtonLink>
                      <SecondaryButtonLink href={`/services/${svc.slug}`}>
                        View Full Details
                      </SecondaryButtonLink>
                      {svc.slug === 'computer-training' && (
                        <SecondaryButtonLink href="/academy">
                          Open Tech Academy
                        </SecondaryButtonLink>
                      )}
                    </CardActions>
                  </BodyCol>
                </DirectoryCard>
              ))}
            </ServiceStack>
          )}
        </Container>
      </Section>

      <CTASection
        title="Need a combined package across multiple technology divisions?"
        description="Tell us your **business or organisational goals** and we will build a **unified proposal** combining engineering, design, AI, security, infrastructure, or training."
        whatsappNumber={settings.whatsappNumber}
      />
    </>
  );
}
