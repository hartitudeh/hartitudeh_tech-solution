'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiEye,
  FiGlobe,
  FiHeart,
  FiLayers,
  FiMapPin,
  FiMonitor,
  FiPenTool,
  FiShield,
  FiSmartphone,
  FiTarget,
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { tokens } from '@/styles/tokens';
import type { SiteSettings } from '@/types';
import { Container } from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { TeamSection } from './TeamSection';

/* ---------- HERO SECTION ---------- */

const AboutHero = styled.section`
  position: relative;
  overflow: hidden;
  padding: 88px 0 84px;
  background: linear-gradient(180deg, ${tokens.colors.surface} 0%, ${tokens.colors.white} 100%);
  border-bottom: 1px solid ${tokens.colors.border};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 58px 0 56px;
  }
`;

const AmbientGlow = styled.div`
  position: absolute;
  top: -120px;
  left: 50%;
  transform: translateX(-50%);
  width: 440px;
  height: 440px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.14) 0%, transparent 70%);
  pointer-events: none;
`;

const HeroCenter = styled.div`
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const GoldPillBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: ${tokens.radii.pill};
  border: 1px solid rgba(212, 160, 36, 0.42);
  background: rgba(245, 158, 11, 0.1);
  color: ${tokens.colors.goldDark};
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const HeroH1 = styled.h1`
  font-family: ${tokens.fonts.display};
  font-size: clamp(2.25rem, 4.6vw, 3.75rem);
  font-weight: 800;
  line-height: 1.12;
  color: ${tokens.colors.navy};
  margin-top: 20px;

  span {
    background: ${tokens.gradients.goldText};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const HeroSubtitle = styled.p`
  margin-top: 20px;
  font-size: 1.08rem;
  line-height: 1.75;
  color: ${tokens.colors.textMuted};
  max-width: 720px;

  strong {
    color: ${tokens.colors.textPrimary};
    font-weight: 600;
  }
`;

const StatsStrip = styled.div`
  position: relative;
  z-index: 1;
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const StatTile = styled.div`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: 16px;
  padding: 20px 14px;
  text-align: center;
  box-shadow: ${tokens.shadows.xs};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  transition: transform 180ms ease, border-color 180ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(212, 160, 36, 0.45);
  }

  svg {
    color: ${tokens.colors.gold};
  }

  strong {
    font-family: ${tokens.fonts.display};
    font-size: 1.75rem;
    font-weight: 800;
    color: ${tokens.colors.goldDark};
    line-height: 1.1;
  }

  span {
    font-size: 0.8rem;
    color: ${tokens.colors.textMuted};
    font-weight: 500;
  }
`;

/* ---------- BANDS & TYPOGRAPHY ---------- */

const Band = styled.section<{ $tone?: 'white' | 'surface' | 'gradient' }>`
  padding: 88px 0;
  background: ${({ $tone = 'white' }) => {
    if ($tone === 'surface') return tokens.colors.surface;
    if ($tone === 'gradient') {
      return `linear-gradient(180deg, ${tokens.colors.surface} 0%, ${tokens.colors.white} 100%)`;
    }
    return tokens.colors.white;
  }};
  border-top: ${({ $tone }) =>
    $tone === 'gradient' || $tone === 'surface'
      ? `1px solid ${tokens.colors.border}`
      : 'none'};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 64px 0;
  }
`;

const GoldEyebrow = styled.span`
  display: inline-block;
  color: ${tokens.colors.goldDark};
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const DisplayH2 = styled.h2`
  font-family: ${tokens.fonts.display};
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  font-weight: 700;
  color: ${tokens.colors.navy};
  margin-top: 10px;
  line-height: 1.16;

  span {
    background: ${tokens.gradients.goldText};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const BodyP = styled.p`
  margin-top: 16px;
  font-size: 1.02rem;
  line-height: 1.76;
  color: ${tokens.colors.textMuted};

  strong {
    color: ${tokens.colors.textPrimary};
    font-weight: 600;
  }
`;

/* ---------- OVERVIEW SPLIT ---------- */

const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 52px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const PurpleBtnLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 13px 26px;
  border-radius: 12px;
  background: ${tokens.colors.royalPurple};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: 0.95rem;
  box-shadow: ${tokens.shadows.sm};
  transition: background-color 180ms ease, transform 180ms ease;

  &:hover {
    background: ${tokens.colors.royalPurpleHover};
    transform: translateY(-2px);
  }
`;

const OutlineBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 24px;
  border-radius: 12px;
  border: 1.5px solid ${tokens.colors.borderStrong};
  background: ${tokens.colors.white};
  color: ${tokens.colors.navy};
  font-weight: 600;
  font-size: 0.95rem;
  transition: border-color 160ms ease, background-color 160ms ease;

  &:hover {
    border-color: ${tokens.colors.royalPurple};
    background: ${tokens.colors.surface};
  }
`;

const StackedCards = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PillarSummaryCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 22px 24px;
  border-radius: 18px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    border-color: rgba(212, 160, 36, 0.45);
    transform: translateY(-2px);
    box-shadow: ${tokens.shadows.sm};
  }
`;

const PurpleIconBox = styled.span`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${tokens.colors.royalPurple};
  color: ${tokens.colors.amber};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: ${tokens.shadows.xs};
`;

/* ---------- VISION & MISSION ---------- */

const TwoCol = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  max-width: 1020px;
  margin: 0 auto;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const VMCard = styled.div`
  padding: 36px 32px;
  border-radius: 24px;
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  box-shadow: ${tokens.shadows.sm};
  transition: border-color 200ms ease, transform 200ms ease;

  &:hover {
    border-color: rgba(212, 160, 36, 0.5);
    transform: translateY(-3px);
  }

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: 1.55rem;
    color: ${tokens.colors.navy};
    margin-top: 18px;
  }

  p {
    margin-top: 12px;
    color: ${tokens.colors.textMuted};
    line-height: 1.75;
    font-size: 0.98rem;
  }
`;

/* ---------- CORE CAPABILITY VERTICAL CARD ---------- */

const VerticalCard = styled.div`
  max-width: 1020px;
  margin: 0 auto;
  padding: 40px;
  border-radius: 24px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  box-shadow: ${tokens.shadows.sm};
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 36px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    padding: 28px 22px;
  }
`;

const OfferingsInset = styled.div`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: 18px;
  padding: 26px;

  h4 {
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${tokens.colors.goldDark};
    margin-bottom: 14px;
  }

  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 11px;
  }

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.93rem;
    color: ${tokens.colors.textPrimary};
    font-weight: 500;

    svg {
      color: ${tokens.colors.gold};
      flex-shrink: 0;
    }
  }
`;

/* ---------- PRINCIPLES 4-COL ---------- */

const FourCol = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const PrincipleCard = styled.div`
  padding: 28px 22px;
  border-radius: 18px;
  background: ${tokens.colors.white};
  border: 1px solid rgba(25, 1, 59, 0.18);
  text-align: center;
  box-shadow: ${tokens.shadows.xs};
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    border-color: ${tokens.colors.gold};
    transform: translateY(-3px);
    box-shadow: ${tokens.shadows.md};
  }

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: 1.18rem;
    color: ${tokens.colors.navy};
    margin-top: 16px;
  }

  p {
    margin-top: 10px;
    font-size: 0.9rem;
    line-height: 1.68;
    color: ${tokens.colors.textMuted};
  }
`;

/* ---------- LEADERSHIP — MEET THE VISIONARY ---------- */

const LeaderGrid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.25fr;
  gap: 48px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const PortraitCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const PortraitFrame = styled.div`
  position: relative;
  width: 100%;
  max-width: 350px;
  aspect-ratio: 1 / 1;
  border-radius: 20px;
  overflow: hidden;
  border: 2px solid rgba(212, 160, 36, 0.42);
  box-shadow: ${tokens.shadows.md};
  background: ${tokens.colors.surface};

  img {
    object-fit: cover;
    object-position: top center;
  }
`;

const SocialLinksRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;

  a {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: ${tokens.colors.surface};
    border: 1px solid ${tokens.colors.border};
    color: ${tokens.colors.navy};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 160ms ease;

    &:hover {
      border-color: ${tokens.colors.gold};
      background: ${tokens.colors.royalPurple};
      color: ${tokens.colors.amber};
    }
  }
`;

const StoryCard = styled.div`
  padding: 28px 30px;
  border-radius: 18px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};

  h4 {
    font-family: ${tokens.fonts.display};
    font-size: 1.28rem;
    color: ${tokens.colors.navy};
    margin-bottom: 12px;
  }

  p {
    font-size: 0.96rem;
    line-height: 1.76;
    color: ${tokens.colors.textMuted};
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }

    strong {
      color: ${tokens.colors.textPrimary};
      font-weight: 600;
    }
  }
`;

const MilestoneList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 14px;
`;

const MilestoneRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;

  p {
    margin: 0;
    font-size: 0.95rem;
    line-height: 1.65;
    color: ${tokens.colors.textMuted};

    strong {
      color: ${tokens.colors.textPrimary};
      font-weight: 600;
    }
  }
`;

const YearPill = styled.span`
  min-width: 64px;
  text-align: center;
  padding: 4px 12px;
  border-radius: ${tokens.radii.pill};
  border: 1px solid rgba(212, 160, 36, 0.42);
  background: rgba(245, 158, 11, 0.1);
  color: ${tokens.colors.goldDark};
  font-size: 0.82rem;
  font-weight: 700;
  flex-shrink: 0;
`;

/* ---------- BOTTOM ROYAL PURPLE CTA ---------- */

const PurpleCtaCard = styled.div`
  max-width: 960px;
  margin: 0 auto;
  border-radius: 26px;
  padding: 60px 44px;
  text-align: center;
  color: ${tokens.colors.white};
  background: linear-gradient(90deg, #19013b 0%, #240254 50%, #19013b 100%);
  box-shadow: ${tokens.shadows.lg};
  position: relative;
  overflow: hidden;

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 42px 24px;
  }

  h2 {
    font-family: ${tokens.fonts.display};
    font-size: clamp(1.85rem, 3.6vw, 2.75rem);
    color: ${tokens.colors.white};
    margin-top: 16px;
  }

  p {
    margin: 16px auto 30px;
    max-width: 600px;
    color: rgba(226, 232, 240, 0.88);
    line-height: 1.74;
    font-size: 1rem;
  }
`;

const GoldCtaBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 15px 32px;
  border-radius: 12px;
  background: ${tokens.gradients.goldCta};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: 0.98rem;
  box-shadow: 0 12px 26px rgba(0, 0, 0, 0.28);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    box-shadow: ${tokens.shadows.goldGlow};
    transform: translateY(-2px);
  }
`;

const StudioInfoCard = styled.div`
  margin-top: 32px;
  padding: 24px 28px;
  border-radius: 18px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;

export function AboutPageClient({ settings }: { settings: SiteSettings }) {
  return (
    <>
      {/* 1. HERO + VERIFIED TECH SOLUTIONS STATS */}
      <AboutHero>
        <AmbientGlow />
        <Container>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Breadcrumbs
              onDark={false}
              items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
            />
          </div>

          <HeroCenter data-aos="fade-up">
            <GoldPillBadge>About HARTITUDEH TECH SOLUTIONS</GoldPillBadge>
            <HeroH1>
              Pioneering Innovation in{' '}
              <span>Software, Design &amp; Digital Transformation</span>
            </HeroH1>
            <HeroSubtitle>
              <strong>HARTITUDEH TECH SOLUTIONS</strong> is a multidisciplinary
              technology and creative solutions powerhouse engineered to deliver{' '}
              <strong>transformative software development</strong>,{' '}
              <strong>iconic brand identities</strong>,{' '}
              <strong>video &amp; motion graphics</strong>,{' '}
              <strong>commercial printing</strong>,{' '}
              <strong>IT consultancy</strong>, and{' '}
              <strong>practical digital skills training</strong> under one unified
              studio.
            </HeroSubtitle>
          </HeroCenter>

          <StatsStrip data-aos="fade-up" data-aos-delay="90">
            <StatTile>
              <FiMonitor size={20} aria-hidden="true" />
              <strong>200+</strong>
              <span>Projects Completed</span>
            </StatTile>
            <StatTile>
              <FiSmartphone size={20} aria-hidden="true" />
              <strong>50+</strong>
              <span>Mobile Apps Built</span>
            </StatTile>
            <StatTile>
              <FiLayers size={20} aria-hidden="true" />
              <strong>15</strong>
              <span>Specialized Tech Divisions</span>
            </StatTile>
            <StatTile>
              <FiGlobe size={20} aria-hidden="true" />
              <strong>22+</strong>
              <span>Nigerian States Reached</span>
            </StatTile>
            <StatTile>
              <FiShield size={20} aria-hidden="true" />
              <strong>10+</strong>
              <span>Global Markets Served</span>
            </StatTile>
          </StatsStrip>
        </Container>
      </AboutHero>

      {/* 2. COMPANY OVERVIEW (2-COLUMN SPLIT) */}
      <Band $tone="white">
        <Container>
          <OverviewGrid>
            <div data-aos="fade-up">
              <GoldEyebrow>Company Overview</GoldEyebrow>
              <DisplayH2>
                A Unified Vision for <span>Digital Excellence</span>
              </DisplayH2>
              <BodyP>
                <strong>HARTITUDEH TECH SOLUTIONS</strong> was created to help
                individuals, startups, SMEs, and organisations{' '}
                <strong>turn ambitious imaginations into high-performing digital assets</strong>.
                Built on visionary leadership, our studio combines{' '}
                <strong>technological precision</strong>,{' '}
                <strong>creative craft</strong>, and{' '}
                <strong>practical execution</strong>.
              </BodyP>
              <BodyP>
                Operating across{' '}
                <Link
                  href="/services/web-development"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  Software &amp; Web Development
                </Link>
                ,{' '}
                <Link
                  href="/services/graphics-branding"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  Graphics Design &amp; Branding
                </Link>
                ,{' '}
                <Link
                  href="/services/video-editing"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  Video &amp; Motion Graphics
                </Link>
                ,{' '}
                <Link
                  href="/services/ai-automation"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  AI &amp; Automation
                </Link>
                ,{' '}
                <Link
                  href="/services/cybersecurity"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  Cybersecurity &amp; Cloud
                </Link>
                ,{' '}
                <Link
                  href="/academy"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  Tech Academy
                </Link>
                , and{' '}
                <Link
                  href="/services/tech-consultancy"
                  style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
                >
                  IT Consultancy
                </Link>
                —we provide{' '}
                <strong>end-to-end solutions designed for long-term growth</strong>.
              </BodyP>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                <PurpleBtnLink href="/contact">
                  Partner With Us <FiArrowRight size={17} aria-hidden="true" />
                </PurpleBtnLink>
                <OutlineBtn href="#capabilities">Explore Capabilities</OutlineBtn>
              </div>
            </div>

            <StackedCards data-aos="fade-up" data-aos-delay="90">
              <PillarSummaryCard>
                <PurpleIconBox>
                  <FiCpu size={22} aria-hidden="true" />
                </PurpleIconBox>
                <div>
                  <h3 style={{ fontFamily: tokens.fonts.display, fontSize: '1.22rem', color: tokens.colors.navy }}>
                    Technology &amp; Software
                  </h3>
                  <p style={{ marginTop: 6, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                    Engineering <strong>custom web applications</strong>, native &amp;
                    cross-platform <strong>mobile apps</strong>, APIs, and{' '}
                    <strong>enterprise tools</strong> built to scale.
                  </p>
                </div>
              </PillarSummaryCard>

              <PillarSummaryCard>
                <PurpleIconBox>
                  <FiPenTool size={22} aria-hidden="true" />
                </PurpleIconBox>
                <div>
                  <h3 style={{ fontFamily: tokens.fonts.display, fontSize: '1.22rem', color: tokens.colors.navy }}>
                    Creative Design, Video &amp; Print
                  </h3>
                  <p style={{ marginTop: 6, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                    Crafting <strong>iconic brand identities</strong>, high-converting{' '}
                    <strong>motion graphics</strong>, promotional videos, and{' '}
                    <strong>precision commercial printing</strong>.
                  </p>
                </div>
              </PillarSummaryCard>

              <PillarSummaryCard>
                <PurpleIconBox>
                  <FiBookOpen size={22} aria-hidden="true" />
                </PurpleIconBox>
                <div>
                  <h3 style={{ fontFamily: tokens.fonts.display, fontSize: '1.22rem', color: tokens.colors.navy }}>
                    Tech Academy &amp; IT Consultancy
                  </h3>
                  <p style={{ marginTop: 6, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                    Training the next generation of <strong>African innovators</strong>{' '}
                    in practical digital skills while guiding businesses on{' '}
                    <strong>digital transformation strategy</strong>.
                  </p>
                </div>
              </PillarSummaryCard>
            </StackedCards>
          </OverviewGrid>
        </Container>
      </Band>

      {/* 3. OUR VISION & OUR MISSION */}
      <Band $tone="gradient">
        <Container>
          <TwoCol>
            <VMCard data-aos="fade-up">
              <span
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(245, 158, 11, 0.12)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  color: tokens.colors.gold,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FiEye size={26} aria-hidden="true" />
              </span>
              <h3>Our Vision</h3>
              <p>
                To become an <strong>internationally recognised technology and creative solutions company</strong>{' '}
                known for <strong>scalable innovation</strong>, quality delivery,{' '}
                <strong>customer satisfaction</strong>, and empowering the next
                generation of <strong>African innovators</strong>.
              </p>
            </VMCard>

            <VMCard data-aos="fade-up" data-aos-delay="80">
              <span
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: 'rgba(25, 1, 59, 0.08)',
                  border: '1px solid rgba(25, 1, 59, 0.18)',
                  color: tokens.colors.royalPurple,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FiTarget size={26} aria-hidden="true" />
              </span>
              <h3>Our Mission</h3>
              <p>
                To empower <strong>individuals, businesses, and organisations</strong>{' '}
                through <strong>innovative technology</strong>,{' '}
                <strong>creative solutions</strong>, and{' '}
                <strong>practical digital skills</strong> that bring ideas to
                life—upholding strict ethical standards,{' '}
                <strong>transparent management</strong>, and client-first partnerships.
              </p>
            </VMCard>
          </TwoCol>
        </Container>
      </Band>

      {/* 4. CORE PRACTICE SHOWCASE (MODELED ON DIVISION 01: HARTITUDEH TECH SOLUTIONS) */}
      <Band $tone="white" id="capabilities">
        <Container>
          <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 48px' }} data-aos="fade-up">
            <GoldEyebrow>Our Practice</GoldEyebrow>
            <DisplayH2>Hartitudeh Tech Solutions Ecosystem</DisplayH2>
            <BodyP>
              Specialized digital engineering, creative production, commercial print,
              and skills empowerment operating under one cohesive standard of
              excellence.
            </BodyP>
          </div>

          <VerticalCard data-aos="fade-up">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <GoldPillBadge>Flagship Practice</GoldPillBadge>
                <span style={{ fontSize: '0.84rem', fontWeight: 600, color: tokens.colors.textMuted }}>
                  Software &amp; Digital Media
                </span>
              </div>
              <h3
                style={{
                  fontFamily: tokens.fonts.display,
                  fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)',
                  color: tokens.colors.navy,
                  marginTop: 14,
                }}
              >
                Hartitudeh Tech Solutions
              </h3>
              <BodyP>
                Your trusted partner in <strong>enterprise digital transformation</strong>.
                We engineer <strong>custom web and mobile software</strong>,{' '}
                <strong>brand identities</strong>, <strong>motion graphics</strong>,
                and high-impact digital products that <strong>elevate modern brands</strong>.
              </BodyP>
              <div style={{ marginTop: 24 }}>
                <PurpleBtnLink href="/services">
                  Explore All Services <FiArrowRight size={16} aria-hidden="true" />
                </PurpleBtnLink>
              </div>
            </div>

            <OfferingsInset>
              <h4>Key Divisions Rendered</h4>
              <ul>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>Web, Software &amp; Mobile App Development</span>
                </li>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>AI Automation, Data Analytics &amp; Cloud DevOps</span>
                </li>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>Cybersecurity, Networking &amp; IT Infrastructure</span>
                </li>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>Graphics Design, Branding, Video &amp; Digital Marketing</span>
                </li>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>All-Purpose Printing (Documents, Banners, Roll-Ups &amp; Ikota Delivery)</span>
                </li>
                <li>
                  <FiCheckCircle size={16} aria-hidden="true" />
                  <span>Computer Training &amp; ICT Education (Tech Academy)</span>
                </li>
              </ul>
            </OfferingsInset>
          </VerticalCard>
        </Container>
      </Band>

      {/* 5. OUR PRINCIPLES — THE VALUES THAT GUIDE OUR GROWTH */}
      <Band $tone="surface">
        <Container>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }} data-aos="fade-up">
            <GoldEyebrow>Our Principles</GoldEyebrow>
            <DisplayH2>The Values That Guide Our Growth</DisplayH2>
          </div>

          <FourCol>
            {[
              {
                icon: <FiHeart size={22} />,
                title: 'Integrity & Trust',
                desc: (
                  <>
                    We uphold the <strong>highest ethical standards</strong>, complete{' '}
                    <strong>transparency</strong>, and strict accountability in every
                    client engagement.
                  </>
                ),
              },
              {
                icon: <FiTarget size={22} />,
                title: 'Cutting-Edge Innovation',
                desc: (
                  <>
                    We actively engineer <strong>next-generation software</strong>,
                    modern <strong>design systems</strong>, and practical digital
                    solutions to stay ahead of global trends.
                  </>
                ),
              },
              {
                icon: <FiAward size={22} />,
                title: 'Uncompromising Excellence',
                desc: (
                  <>
                    We reject cookie-cutter execution, delivering{' '}
                    <strong>exceptional quality</strong>, accessibility, and{' '}
                    <strong>world-class craft</strong> across every deliverable.
                  </>
                ),
              },
              {
                icon: <FiEye size={22} />,
                title: 'Complete Transparency',
                desc: (
                  <>
                    We maintain <strong>clear communication</strong>, verified
                    documentation, <strong>honest scoping</strong>, and dependable
                    reporting for every client.
                  </>
                ),
              },
            ].map((val, idx) => (
              <PrincipleCard
                key={val.title}
                data-aos="fade-up"
                data-aos-delay={idx * 65}
              >
                <PurpleIconBox style={{ margin: '0 auto' }}>{val.icon}</PurpleIconBox>
                <h3>{val.title}</h3>
                <p>{val.desc}</p>
              </PrincipleCard>
            ))}
          </FourCol>
        </Container>
      </Band>

      {/* 6. LEADERSHIP — MEET THE VISIONARY */}
      <Band $tone="white">
        <Container>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 52px' }} data-aos="fade-up">
            <GoldEyebrow>Leadership</GoldEyebrow>
            <DisplayH2>Meet The Visionary</DisplayH2>
          </div>

          <LeaderGrid>
            <PortraitCard data-aos="fade-up">
              <PortraitFrame>
                <Image
                  src="/assets/ceo-pelumi.jpg"
                  alt="Adeyemi Pelumi Obaloluwa — Founder & Chief Executive Officer"
                  fill
                  sizes="(max-width: 1024px) 100vw, 350px"
                />
              </PortraitFrame>
              <h3
                style={{
                  fontFamily: tokens.fonts.display,
                  fontSize: '1.55rem',
                  color: tokens.colors.navy,
                  marginTop: 20,
                }}
              >
                Adeyemi Pelumi Obaloluwa
              </h3>
              <p
                style={{
                  color: tokens.colors.goldDark,
                  fontWeight: 600,
                  fontSize: '0.96rem',
                  marginTop: 4,
                }}
              >
                Founder &amp; Chief Executive Officer
              </p>

              <SocialLinksRow aria-label="Founder official profiles">
                <a
                  href="https://twitter.com/hartitudehtech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                >
                  <FaXTwitter size={15} />
                </a>
                <a
                  href="https://linkedin.com/in/adeyemi-pelumi-obaloluwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  href="https://youtube.com/@hartitudeh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <FaYoutube size={16} />
                </a>
                <a
                  href="https://facebook.com/hartitudehempire"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={14} />
                </a>
                <a
                  href="https://instagram.com/hartitudehempire"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram size={15} />
                </a>
                <a
                  href="https://hartitudehempire.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Website"
                >
                  <FiGlobe size={15} />
                </a>
              </SocialLinksRow>
            </PortraitCard>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }} data-aos="fade-up" data-aos-delay="90">
              <StoryCard>
                <h4>The Journey</h4>
                <p>
                  <strong>Adeyemi Pelumi Obaloluwa</strong> is a dynamic entrepreneur,
                  technology strategist, and visionary leader who founded{' '}
                  <strong>HARTITUDEH TECH SOLUTIONS</strong> with a bold mission — to
                  empower individuals, startups, and organisations through innovative
                  software engineering, creative branding, digital media, and practical
                  technology skills.
                </p>
                <p>
                  Starting from humble beginnings, Pelumi identified a critical market
                  gap for a trusted, all-in-one technology and creative solutions
                  partner built for a digital-first generation. What began as a deep
                  passion for software innovation quickly evolved into a full-spectrum
                  tech studio serving clients across Nigeria and global markets.
                </p>
                <p>
                  Under his hands-on leadership, <strong>Hartitudeh Tech Solutions</strong>{' '}
                  has delivered <strong>200+ completed projects</strong> and{' '}
                  <strong>50+ mobile applications</strong> for clients across{' '}
                  <strong>22+ Nigerian states and 10+ global markets</strong>, anchored
                  by an uncompromising commitment to measurable results.
                </p>
              </StoryCard>

              <StoryCard>
                <h4>Vision for the Future</h4>
                <p>
                  Pelumi envisions <strong>HARTITUDEH TECH SOLUTIONS</strong> becoming
                  a global household name — a trusted technology ecosystem where anyone
                  can access world-class software engineering, visual branding, video
                  production, and commercial printing while{' '}
                  <strong>training the next generation of African innovators</strong>{' '}
                  through the HARTITUDEH Tech Academy.
                </p>
              </StoryCard>

              <StoryCard>
                <h4>Key Milestones</h4>
                <MilestoneList>
                  <MilestoneRow>
                    <YearPill>2019</YearPill>
                    <p>
                      Founded the <strong>Hartitudeh</strong> vision to bridge practical
                      technology innovation with everyday business growth.
                    </p>
                  </MilestoneRow>
                  <MilestoneRow>
                    <YearPill>2021</YearPill>
                    <p>
                      Launched <strong>Hartitudeh Tech Solutions</strong>, delivering
                      custom software and <strong>digital transformation</strong> for
                      businesses across Africa.
                    </p>
                  </MilestoneRow>
                  <MilestoneRow>
                    <YearPill>2023</YearPill>
                    <p>
                      Expanded end-to-end creative and production capabilities across{' '}
                      <strong>Brand Identity, Video &amp; Motion Graphics</strong>, and{' '}
                      <strong>Commercial Print Publishing</strong>.
                    </p>
                  </MilestoneRow>
                  <MilestoneRow>
                    <YearPill>2025</YearPill>
                    <p>
                      Scaled engineering, creative, and <strong>Tech Academy</strong>{' '}
                      operations serving clients across <strong>22+ Nigerian states</strong>{' '}
                      and <strong>10+ global markets</strong>.
                    </p>
                  </MilestoneRow>
                </MilestoneList>
              </StoryCard>
            </div>
          </LeaderGrid>

          <StudioInfoCard data-aos="fade-up">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <FiMapPin size={22} color={tokens.colors.electricBlue} style={{ marginTop: 2 }} />
              <div>
                <strong style={{ color: tokens.colors.navy, display: 'block' }}>
                  HARTITUDEH TECH SOLUTIONS — Lagos Studio
                </strong>
                <span style={{ color: tokens.colors.textMuted, fontSize: '0.94rem' }}>
                  {settings.address} &bull; {settings.primaryPhone} / {settings.secondaryPhone} &bull;{' '}
                  {settings.email}
                </span>
              </div>
            </div>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 600,
                color: tokens.colors.electricBlue,
              }}
            >
              Get Directions &amp; Contact <FiArrowRight size={15} />
            </Link>
          </StudioInfoCard>
        </Container>
      </Band>

      {/* 7. MULTIDISCIPLINARY SPECIALISTS TEAM SECTION */}
      <TeamSection tone="surface" showFullPageLink compactHeader />

      {/* 8. BOTTOM ROYAL-PURPLE CTA BANNER */}
      <Band $tone="white">
        <Container>
          <PurpleCtaCard data-aos="fade-up">
            <FiCode size={48} color={tokens.colors.amber} aria-hidden="true" />
            <h2>Ready to Bring Your Digital Vision to Life?</h2>
            <p>
              Whether you are seeking <strong style={{ color: '#FFFFFF' }}>custom enterprise software</strong>, a{' '}
              <strong style={{ color: '#FFFFFF' }}>mobile application</strong>, cohesive{' '}
              <strong style={{ color: '#FFFFFF' }}>brand identity</strong>,{' '}
              <strong style={{ color: '#FFFFFF' }}>motion graphics</strong>, commercial
              printing, or <strong style={{ color: '#FFFFFF' }}>hands-on tech training</strong>, our
              team is ready to deliver <strong style={{ color: '#FFFFFF' }}>measurable results</strong>.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <GoldCtaBtn href="/contact">
                Contact Tech Solutions <FiArrowRight size={18} aria-hidden="true" />
              </GoldCtaBtn>
              <Link
                href="/request-a-quote"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '15px 28px',
                  borderRadius: 12,
                  border: '1.5px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                }}
              >
                Request a Project Quote
              </Link>
            </div>
          </PurpleCtaCard>
        </Container>
      </Band>
    </>
  );
}
