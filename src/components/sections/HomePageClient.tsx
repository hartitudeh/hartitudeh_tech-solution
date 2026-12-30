'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styled from 'styled-components';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import {
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiCompass,
  FiExternalLink,
  FiImage,
  FiLayers,
  FiMapPin,
  FiMonitor,
  FiPenTool,
  FiPrinter,
  FiShield,
  FiSmartphone,
  FiVideo,
  FiX,
} from 'react-icons/fi';
import { HiOutlineLightBulb } from 'react-icons/hi';
import { tokens } from '@/styles/tokens';
import type { Service, SiteSettings } from '@/types';
import { Container, ServiceIcon } from '@/components/ui/Primitives';
import { RichText } from '@/components/ui/RichText';
import { TeamSection } from './TeamSection';

/* ---------- HERO CAROUSEL STYLES ---------- */

const HeroWrapper = styled.section`
  position: relative;
  min-height: 85vh;
  background-color: ${tokens.colors.navyDeep};
  color: ${tokens.colors.white};
  overflow: hidden;
  display: flex;
  align-items: center;
  padding: 92px 0 100px;

  @media (max-width: ${tokens.breakpoints.md}) {
    min-height: auto;
    padding: 64px 0 88px;
  }
`;

const SlideBgLayer = styled.div<{ $opacity: number }>`
  position: absolute;
  inset: 0;
  z-index: 0;
  transition: opacity 500ms ease;

  img {
    object-fit: cover;
    opacity: ${({ $opacity }) => $opacity};
  }
`;

const SlideOverlay = styled.div<{ $tint: string }>`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: ${({ $tint }) => $tint};
`;

const HeroContent = styled(Container)`
  position: relative;
  z-index: 2;
`;

const HeroSplit = styled.div`
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  gap: 48px;
  align-items: center;
  max-width: 1152px;
  margin: 0 auto;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 36px;
    text-align: left;
  }
`;

const HeroCentered = styled.div`
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const HeroPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: ${tokens.radii.pill};
  border: 1px solid rgba(251, 191, 36, 0.42);
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  backdrop-filter: blur(8px);
`;

const HeroHeading = styled.h1`
  font-family: ${tokens.fonts.display};
  font-size: clamp(2.5rem, 5vw, 4.15rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${tokens.colors.white};
  margin-top: 20px;

  span {
    color: ${tokens.colors.amber};
  }
`;

const HeroSub = styled.p<{ $centered?: boolean }>`
  margin-top: 20px;
  font-size: 1.08rem;
  line-height: 1.74;
  color: rgba(226, 232, 240, 0.9);
  max-width: ${({ $centered }) => ($centered ? '680px' : '580px')};

  strong {
    color: ${tokens.colors.white};
    font-weight: 600;
  }
`;

const FeaturePillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
`;

const FeaturePill = styled.span`
  padding: 7px 14px;
  border-radius: ${tokens.radii.pill};
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: ${tokens.colors.white};
  font-size: 0.78rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
`;

const HeroButtons = styled.div<{ $centered?: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${({ $centered }) => ($centered ? 'center' : 'flex-start')};
  gap: 14px;
  margin-top: 32px;
`;

const GoldCtaLink = styled(Link)<{ $large?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border-radius: ${tokens.radii.sm};
  background: ${tokens.gradients.goldCta};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: ${({ $large }) => ($large ? '1.04rem' : '0.95rem')};
  padding: ${({ $large }) => ($large ? '15px 34px' : '12px 24px')};
  transition: transform 200ms ease, box-shadow 220ms ease, filter 200ms ease;
  box-shadow: 0 8px 24px rgba(198, 137, 16, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${tokens.shadows.goldGlow};
    filter: brightness(1.04);
  }
`;

const HeroOutlineLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 28px;
  border-radius: ${tokens.radii.sm};
  border: 2px solid rgba(255, 255, 255, 0.42);
  color: ${tokens.colors.white};
  font-weight: 600;
  font-size: 0.98rem;
  transition: all 180ms ease;

  &:hover {
    background: ${tokens.colors.white};
    color: ${tokens.colors.navyDeep};
    border-color: ${tokens.colors.white};
  }
`;

const VideoCard = styled.div`
  position: relative;
  width: 100%;
  max-width: 440px;
  aspect-ratio: 1 / 1;
  margin-left: auto;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(34, 211, 238, 0.34);
  box-shadow: ${tokens.shadows.cyanGlow};
  background: ${tokens.colors.navyDeep};

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: ${tokens.breakpoints.lg}) {
    margin: 0 auto;
    max-width: 380px;
  }
`;

const ArrowBtn = styled.button<{ $side: 'left' | 'right' }>`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $side }) => ($side === 'left' ? 'left: 20px;' : 'right: 20px;')}
  z-index: 4;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(8px);
  color: ${tokens.colors.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 180ms ease;

  &:hover {
    background: ${tokens.colors.gold};
    border-color: ${tokens.colors.gold};
    color: ${tokens.colors.navyDeep};
  }

  @media (max-width: ${tokens.breakpoints.md}) {
    display: none;
  }
`;

const DotsRow = styled.div`
  position: absolute;
  left: 50%;
  bottom: 28px;
  transform: translateX(-50%);
  z-index: 4;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SlideDot = styled.button<{ $active: boolean }>`
  height: 10px;
  width: ${({ $active }) => ($active ? '34px' : '10px')};
  border-radius: ${tokens.radii.pill};
  border: none;
  padding: 0;
  cursor: pointer;
  background: ${({ $active }) =>
    $active ? tokens.colors.amber : 'rgba(255, 255, 255, 0.4)'};
  box-shadow: ${({ $active }) =>
    $active ? '0 0 12px rgba(251, 191, 36, 0.6)' : 'none'};
  transition: all 240ms ease;
`;

/* ---------- TRUST / CAPABILITY STRIP ---------- */

const TrustStrip = styled.section`
  background: ${tokens.colors.surface};
  border-bottom: 1px solid ${tokens.colors.border};
  padding: 26px 0;
`;

const TrustGrid = styled.div`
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

const TrustItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  span {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: ${tokens.colors.white};
    border: 1px solid ${tokens.colors.border};
    color: ${tokens.colors.gold};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  strong {
    display: block;
    font-size: 0.92rem;
    color: ${tokens.colors.navy};
  }

  small {
    display: block;
    font-size: 0.8rem;
    color: ${tokens.colors.textMuted};
  }
`;

/* ---------- SHARED LANDING SECTION STYLES ---------- */

const Band = styled.section<{ $bg: 'surface' | 'white' }>`
  padding: 96px 0;
  background-color: ${({ $bg }) =>
    $bg === 'surface' ? tokens.colors.surface : tokens.colors.white};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 68px 0;
  }
`;

const GoldEyebrow = styled.span`
  display: inline-block;
  color: ${tokens.colors.gold};
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const DisplayH2 = styled.h2`
  font-family: ${tokens.fonts.display};
  font-size: clamp(1.95rem, 3.6vw, 2.75rem);
  font-weight: 700;
  color: ${tokens.colors.navy};
  margin-top: 10px;
  line-height: 1.18;
`;

const CenteredHeader = styled.div`
  text-align: center;
  max-width: 720px;
  margin: 0 auto 56px;

  p {
    margin-top: 14px;
    font-size: 1.03rem;
    color: ${tokens.colors.textMuted};
    line-height: 1.72;

    strong {
      color: ${tokens.colors.textPrimary};
      font-weight: 600;
    }
  }
`;

/* ---------- OVERVIEW + STATS ---------- */

const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 56px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const BodyCopy = styled.p`
  margin-top: 18px;
  font-size: 1.02rem;
  line-height: 1.76;
  color: ${tokens.colors.textMuted};

  strong {
    color: ${tokens.colors.textPrimary};
    font-weight: 600;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
`;

const StatCard = styled.div`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: 18px;
  padding: 28px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  box-shadow: ${tokens.shadows.xs};
  transition: transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease;

  &:hover {
    transform: translateY(-3px);
    border-color: rgba(212, 160, 36, 0.45);
    box-shadow: ${tokens.shadows.md};
  }

  svg {
    color: ${tokens.colors.gold};
  }

  strong {
    font-family: ${tokens.fonts.display};
    font-size: 2.15rem;
    font-weight: 800;
    color: ${tokens.colors.navy};
    line-height: 1.1;
  }

  span {
    font-size: 0.9rem;
    color: ${tokens.colors.textMuted};
    font-weight: 500;
  }
`;

/* ---------- SERVICES 2x2 ---------- */

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ServiceCard = styled.div`
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  border-radius: 20px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: border-color 220ms ease, transform 220ms ease, box-shadow 220ms ease;

  &:hover {
    border-color: rgba(212, 160, 36, 0.45);
    transform: translateY(-4px);
    box-shadow: ${tokens.shadows.md};
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 24px;
  }
`;

const BlueCyanBadge = styled.span`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%);
  color: ${tokens.colors.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.22);
`;

const ServiceTitle = styled.h3`
  font-family: ${tokens.fonts.display};
  font-size: 1.48rem;
  font-weight: 700;
  color: ${tokens.colors.navy};
`;

const ServiceDesc = styled.p`
  font-size: 0.97rem;
  line-height: 1.7;
  color: ${tokens.colors.textMuted};

  strong {
    color: ${tokens.colors.textPrimary};
    font-weight: 600;
  }
`;

const BulletList = styled.ul`
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 14px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.92rem;
    color: ${tokens.colors.textPrimary};
    font-weight: 500;

    svg {
      color: ${tokens.colors.gold};
      flex-shrink: 0;
    }
  }
`;

const ServiceExploreLink = styled(Link)`
  margin-top: auto;
  padding-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${tokens.colors.gold};
  transition: gap 160ms ease, color 160ms ease;

  &:hover {
    gap: 11px;
    color: ${tokens.colors.goldDark};
  }
`;

const AllServicesHeading = styled.div`
  margin-top: 56px;
  margin-bottom: 24px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: clamp(1.45rem, 2.5vw, 1.95rem);
    color: ${tokens.colors.navy};
    margin-top: 6px;
  }
`;

const AllServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const MiniServiceTile = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border-radius: 14px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    border-color: rgba(198, 137, 16, 0.55);
    transform: translateY(-3px);
    box-shadow: ${tokens.shadows.goldHover};
  }
`;

const ExtraPillarsBar = styled.div`
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ExtraPillarLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  border-radius: 16px;
  background: ${tokens.gradients.purpleBanner};
  color: ${tokens.colors.white};
  border: 1px solid rgba(198, 137, 16, 0.25);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${tokens.shadows.md};
  }

  strong {
    display: block;
    font-family: ${tokens.fonts.display};
    font-size: 1.12rem;
  }

  small {
    display: block;
    margin-top: 3px;
    color: ${tokens.colors.textOnDarkMuted};
    font-size: 0.86rem;
  }
`;

/* ---------- PORTFOLIO 3x2 ---------- */

const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const PortfolioCard = styled.article`
  border-radius: 18px;
  overflow: hidden;
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  transition: border-color 220ms ease, transform 220ms ease, box-shadow 220ms ease;

  &:hover {
    border-color: rgba(212, 160, 36, 0.45);
    transform: translateY(-4px);
    box-shadow: ${tokens.shadows.md};
  }
`;

const PortfolioImageBox = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: ${tokens.colors.navy};

  img {
    object-fit: cover;
    transition: transform 500ms ease;
  }

  ${PortfolioCard}:hover & img {
    transform: scale(1.09);
  }
`;

const PortfolioOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(2, 8, 23, 0.88) 0%,
    rgba(2, 8, 23, 0.25) 55%,
    transparent 100%
  );
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 22px;
  opacity: 0;
  transition: opacity 260ms ease;

  ${PortfolioCard}:hover &,
  ${PortfolioCard}:focus-within & {
    opacity: 1;
  }
`;

const OverlayActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: ${tokens.gradients.goldSolid};
  color: ${tokens.colors.white};
  font-weight: 600;
  font-size: 0.88rem;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);

  &:hover {
    filter: brightness(1.08);
  }
`;

const PortfolioCaption = styled.div`
  padding: 22px 24px;

  span {
    display: block;
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${tokens.colors.goldDark};
  }

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: 1.18rem;
    font-weight: 700;
    color: ${tokens.colors.navy};
    margin-top: 6px;
  }
`;

/* ---------- FAQ ---------- */

const FaqWrap = styled.div`
  max-width: 780px;
  margin: 0 auto;
`;

/* ---------- WHY CHOOSE US + READY TO START ---------- */

const WhySplit = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: 36px;
  }
`;

const WhyChecklist = styled.ul`
  list-style: none;
  margin: 28px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 15px;

  li {
    display: flex;
    align-items: center;
    gap: 14px;
    font-size: 1rem;
    color: ${tokens.colors.textPrimary};
    font-weight: 500;
  }
`;

const GoldCheckCircle = styled.span`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(212, 160, 36, 0.12);
  border: 1px solid rgba(212, 160, 36, 0.35);
  color: ${tokens.colors.goldDark};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ReadyCard = styled.div`
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  border-radius: 20px;
  padding: 44px 36px;
  text-align: center;
  box-shadow: ${tokens.shadows.xs};

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: 1.7rem;
    font-weight: 700;
    color: ${tokens.colors.navy};
  }

  p {
    margin-top: 14px;
    font-size: 1rem;
    line-height: 1.74;
    color: ${tokens.colors.textMuted};

    strong {
      color: ${tokens.colors.textPrimary};
      font-weight: 600;
    }
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 32px 22px;
  }
`;

const GoldSolidCta = styled(Link)`
  margin-top: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 13px 28px;
  border-radius: 8px;
  background: ${tokens.gradients.goldCta};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: 0.96rem;
  transition: transform 180ms ease, box-shadow 200ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${tokens.shadows.goldGlow};
  }
`;

/* ---------- DATA FROM REFERENCE PAGE ---------- */

interface HeroSlide {
  id: number;
  eyebrow: string;
  icon: React.ReactNode;
  titlePrefix: string;
  titleHighlight: string;
  bgImage: string;
  bgOpacity: number;
  tint: string;
  isVideoSplit?: boolean;
  body: React.ReactNode;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: 'Hartitudeh Tech',
    icon: <FiCode size={15} />,
    titlePrefix: 'Hartitudeh Tech',
    titleHighlight: 'Solutions',
    bgImage: '/assets/slide-tech.jpg',
    bgOpacity: 0.25,
    tint: 'linear-gradient(180deg, rgba(2,8,23,0.72) 0%, rgba(2,8,23,0.62) 50%, rgba(2,8,23,0.92) 100%)',
    isVideoSplit: true,
    body: (
      <>
        We provide <strong>custom software development services</strong>, building
        tailored <strong>enterprise applications</strong>,{' '}
        <strong>high-converting web &amp; mobile apps</strong>,{' '}
        <strong>iconic brand identities</strong>, and{' '}
        <strong>motion graphics</strong> that help businesses{' '}
        <strong>solve problems, streamline operations, and grow</strong>.
      </>
    ),
  },
  {
    id: 2,
    eyebrow: 'Software Development',
    icon: <FiCode size={15} />,
    titlePrefix: 'Building Digital',
    titleHighlight: 'Solutions',
    bgImage: '/assets/slide-tech.jpg',
    bgOpacity: 0.42,
    tint: 'linear-gradient(135deg, rgba(2,8,23,0.72) 0%, rgba(37,99,235,0.28) 50%, rgba(6,182,212,0.28) 100%)',
    body: (
      <>
        Custom <strong>web and mobile applications</strong> engineered with{' '}
        <strong>modern cloud architectures</strong> for maximum{' '}
        <strong>performance, security, and scalability</strong>.
      </>
    ),
  },
  {
    id: 3,
    eyebrow: 'Graphic Design & Branding',
    icon: <FiPenTool size={15} />,
    titlePrefix: 'Creative Visual',
    titleHighlight: 'Identity',
    bgImage: '/assets/slide-branding.jpg',
    bgOpacity: 0.42,
    tint: 'linear-gradient(135deg, rgba(2,8,23,0.74) 0%, rgba(168,85,247,0.26) 55%, rgba(236,72,153,0.24) 100%)',
    body: (
      <>
        High-impact logos, <strong>brand identities</strong>, and custom{' '}
        <strong>visual design systems</strong> that help your business stand out and
        establish <strong>global credibility</strong>.
      </>
    ),
  },
  {
    id: 4,
    eyebrow: 'Video & Motion Graphics',
    icon: <FiVideo size={15} />,
    titlePrefix: 'Stunning Video',
    titleHighlight: 'Production',
    bgImage: '/assets/slide-video.jpg',
    bgOpacity: 0.42,
    tint: 'linear-gradient(135deg, rgba(2,8,23,0.74) 0%, rgba(249,115,22,0.24) 55%, rgba(239,68,68,0.22) 100%)',
    body: (
      <>
        High-converting <strong>video content</strong>,{' '}
        <strong>2D/3D motion graphics</strong>, and promotional showcases designed to{' '}
        <strong>captivate and convert viewers</strong>.
      </>
    ),
  },
  {
    id: 5,
    eyebrow: 'Printing & Digital Media',
    icon: <FiPrinter size={15} />,
    titlePrefix: 'Premium Print',
    titleHighlight: 'Solutions',
    bgImage: '/assets/slide-print.jpg',
    bgOpacity: 0.42,
    tint: 'linear-gradient(135deg, rgba(2,8,23,0.74) 0%, rgba(34,197,94,0.22) 55%, rgba(20,184,166,0.25) 100%)',
    body: (
      <>
        Precision <strong>commercial printing</strong>,{' '}
        <strong>corporate branding collateral</strong>, and large-format signage for{' '}
        <strong>unforgettable brand presence</strong>.
      </>
    ),
  },
];

const FLAGSHIP_SERVICES = [
  {
    title: 'Software Development',
    href: '/services/software-development',
    icon: <FiCode size={26} />,
    desc: (
      <>
        Custom <strong>web applications</strong>,{' '}
        <strong>native &amp; cross-platform mobile apps</strong>, and{' '}
        <strong>enterprise software systems</strong> (ERP, CRM, POS, School, Hospital
        &amp; Inventory) engineered for speed, security, and scale.
      </>
    ),
    bullets: [
      'Web Applications',
      'Mobile Apps (iOS & Android)',
      'Enterprise ERP, CRM & POS',
      'Cloud & DevOps Solutions',
    ],
  },
  {
    title: 'Graphic Design & Branding',
    href: '/services/graphics-branding',
    icon: <FiPenTool size={26} />,
    desc: (
      <>
        High-impact logos, <strong>brand identities</strong>, and custom{' '}
        <strong>UI/UX design systems</strong> that help brands stand out and establish{' '}
        <strong>global credibility</strong>.
      </>
    ),
    bullets: [
      'Logo & Brand Identity',
      'Company Profiles & Brochures',
      'Product Mockups & Guidelines',
      'UI/UX Design Systems',
    ],
  },
  {
    title: 'Video Production & Multimedia',
    href: '/services/video-editing',
    icon: <FiVideo size={26} />,
    desc: (
      <>
        High-converting <strong>video production</strong>, 2D/3D animation,{' '}
        <strong>AI marketing videos</strong>, and{' '}
        <strong>dynamic motion graphics</strong> designed to{' '}
        <strong>inspire and convert viewers</strong>.
      </>
    ),
    bullets: [
      'Promotional & Corporate Videos',
      '2D/3D Animation & Motion Graphics',
      'AI Marketing Videos & YouTube',
      'Professional Voiceovers',
    ],
  },
  {
    title: 'AI, Cloud & Cybersecurity',
    href: '/services/ai-automation',
    icon: <FiShield size={26} />,
    desc: (
      <>
        Intelligent <strong>AI chatbots &amp; workflow automation</strong>,{' '}
        <strong>AWS/Azure/GCP cloud engineering</strong>,{' '}
        <strong>cybersecurity auditing</strong>, and office{' '}
        <strong>networking &amp; CCTV infrastructure</strong>.
      </>
    ),
    bullets: [
      'AI Chatbots & Process Automation',
      'Cybersecurity & Vulnerability Audits',
      'AWS, Azure, GCP & Docker',
      'Networking, Servers & CCTV',
    ],
  },
];

interface PortfolioPreviewItem {
  id: string;
  category: string;
  title: string;
  image: string;
  actionType: 'website' | 'gallery';
  summary: string;
  serviceParam: string;
}

const PORTFOLIO_SHOWCASE: PortfolioPreviewItem[] = [
  {
    id: 'pf-1',
    category: 'Web Development',
    title: 'E-Commerce Platform',
    image: '/assets/portfolio-ecommerce.jpg',
    actionType: 'website',
    summary:
      'High-converting e-commerce storefront engineered with fast product discovery, seamless checkout flows, and responsive mobile architecture.',
    serviceParam: 'Software & Web Development',
  },
  {
    id: 'pf-2',
    category: 'Graphics',
    title: 'Corporate Brand Identity',
    image: '/assets/portfolio-brand.jpg',
    actionType: 'gallery',
    summary:
      'Complete corporate visual identity system spanning logo lockups, colour guidelines, stationery, and digital brand templates.',
    serviceParam: 'Graphics Design & Branding',
  },
  {
    id: 'pf-3',
    category: 'Web Development',
    title: 'Real Estate Website',
    image: '/assets/portfolio-realestate.jpg',
    actionType: 'website',
    summary:
      'Property discovery and investment showcase website with interactive listing filters, visual galleries, and lead-capture workflows.',
    serviceParam: 'Software & Web Development',
  },
  {
    id: 'pf-4',
    category: 'Video Editing',
    title: 'Promotional Video',
    image: '/assets/portfolio-video.jpg',
    actionType: 'gallery',
    summary:
      'High-energy promotional video cut combining colour grading, crisp sound mixing, and custom 2D/3D motion graphics.',
    serviceParam: 'Video Editing & Motion Graphics',
  },
  {
    id: 'pf-5',
    category: 'Print',
    title: 'Restaurant Menu Design',
    image: '/assets/portfolio-menu.jpg',
    actionType: 'gallery',
    summary:
      'Editorial hospitality menu design and commercial print production crafted for durability, visual appetite appeal, and readability.',
    serviceParam: 'Printing & Publishing',
  },
  {
    id: 'pf-6',
    category: 'Web Development',
    title: 'Mobile Banking App',
    image: '/assets/portfolio-banking.jpg',
    actionType: 'website',
    summary:
      'Clean, security-first digital finance interface designed for clear transaction tracking, fast onboarding, and everyday reliability.',
    serviceParam: 'Software & Web Development',
  },
];

const LANDING_FAQS = [
  {
    question: 'What services does Hartitudeh Tech Solutions offer?',
    answer:
      'We deliver **15 specialized technology & creative divisions**—including **Web & Software Development**, **Mobile Apps**, **Graphics & Branding**, **All-Purpose Printing & Publishing (documents, banners, roll-ups & Ikota doorstep delivery)**, **Digital Marketing**, **AI & Automation**, **Cybersecurity**, **Networking & CCTV**, **ICT Training**, **Cloud & DevOps**, **IT Consultancy**, **Data Analytics**, **Video Production**, and **E-commerce Technology**.',
  },
  {
    question: 'How long does it take to complete a project?',
    answer:
      'Project timelines vary based on **complexity and scope**. A simple website typically takes **2–4 weeks**, while a complex web application can take **2–6 months**. We provide **detailed milestone timelines** during your initial consultation and keep you updated throughout.',
  },
  {
    question: 'What is your pricing structure?',
    answer:
      "We offer **competitive pricing** tailored to each project's requirements. We provide **detailed written quotes** after understanding your goals during our initial consultation, anchored in **transparent pricing with no hidden fees**.",
  },
  {
    question: 'Do you offer ongoing support after project completion?',
    answer:
      'Yes! We provide **post-launch support and maintenance packages** to ensure your digital solutions continue to perform optimally—including **bug fixes, updates, security patches, and feature enhancements** as needed.',
  },
  {
    question: 'Can you work with existing designs or branding?',
    answer:
      "Absolutely! We're flexible and can work seamlessly with your **existing brand guidelines and designs**, or start from scratch to build a **completely new visual identity**. Our goal is to **bring your vision to life**.",
  },
  {
    question: 'What technologies do you use for development?',
    answer:
      "We use modern, industry-standard technologies including **React, Next.js, TypeScript, Node.js, Python**, and scalable **cloud platforms**. We select the best tech stack based on your project's specific requirements for **optimal performance and scalability**.",
  },
];

const WHY_CHOOSE_ITEMS = [
  'Experienced team of developers and designers',
  'Cutting-edge technologies and best practices',
  'Agile development methodology',
  'Transparent communication and updates',
  'On-time delivery guarantee',
  'Post-launch support and maintenance',
];

export function HomePageClient({
  services,
  settings,
}: {
  services: Service[];
  settings: SiteSettings;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | false>(false);
  const [selectedPortfolio, setSelectedPortfolio] =
    useState<PortfolioPreviewItem | null>(null);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReducedMotion) return;

    const timer = window.setInterval(nextSlide, 7000);
    return () => window.clearInterval(timer);
  }, [paused, nextSlide]);

  const currentSlide = HERO_SLIDES[activeSlide];
  void settings;

  return (
    <>
      {/* 1. 5-SLIDE FULL-WIDTH DARK NAVY HERO CAROUSEL */}
      <HeroWrapper
        aria-roledescription="carousel"
        aria-label="Hartitudeh Tech Solutions Showcase"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') nextSlide();
          if (e.key === 'ArrowLeft') prevSlide();
        }}
      >
        <SlideBgLayer $opacity={currentSlide.bgOpacity}>
          <Image
            src={currentSlide.bgImage}
            alt={currentSlide.eyebrow}
            fill
            priority
            sizes="100vw"
          />
        </SlideBgLayer>
        <SlideOverlay $tint={currentSlide.tint} />

        <ArrowBtn
          type="button"
          $side="left"
          aria-label="Previous slide"
          onClick={prevSlide}
        >
          <FiChevronLeft size={24} />
        </ArrowBtn>
        <ArrowBtn
          type="button"
          $side="right"
          aria-label="Next slide"
          onClick={nextSlide}
        >
          <FiChevronRight size={24} />
        </ArrowBtn>

        <HeroContent>
          {currentSlide.isVideoSplit ? (
            <HeroSplit>
              <div>
                <HeroPill>
                  {currentSlide.icon} {currentSlide.eyebrow}
                </HeroPill>
                <HeroHeading>
                  {currentSlide.titlePrefix}{' '}
                  <span>{currentSlide.titleHighlight}</span>
                </HeroHeading>
                <HeroSub>{currentSlide.body}</HeroSub>
                <FeaturePillRow>
                  <FeaturePill>Web &amp; Mobile Apps</FeaturePill>
                  <FeaturePill>UI/UX &amp; Branding</FeaturePill>
                  <FeaturePill>Video &amp; Motion</FeaturePill>
                  <FeaturePill>Print Media</FeaturePill>
                </FeaturePillRow>
                <HeroButtons>
                  <GoldCtaLink href="/request-a-quote" $large>
                    Start Your Project <FiArrowRight size={19} aria-hidden="true" />
                  </GoldCtaLink>
                  <HeroOutlineLink href="#services">View Services</HeroOutlineLink>
                </HeroButtons>
              </div>

              <VideoCard>
                <video
                  src="/assets/ht-hero-video.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Hartitudeh Tech animated brand showcase"
                />
              </VideoCard>
            </HeroSplit>
          ) : (
            <HeroCentered>
              <HeroPill>
                {currentSlide.icon} {currentSlide.eyebrow}
              </HeroPill>
              <HeroHeading>
                {currentSlide.titlePrefix}{' '}
                <span>{currentSlide.titleHighlight}</span>
              </HeroHeading>
              <HeroSub $centered>{currentSlide.body}</HeroSub>
              <HeroButtons $centered>
                <GoldCtaLink href="/request-a-quote" $large>
                  Start Your Project <FiArrowRight size={19} aria-hidden="true" />
                </GoldCtaLink>
                <HeroOutlineLink href="#services">View Services</HeroOutlineLink>
              </HeroButtons>
            </HeroCentered>
          )}
        </HeroContent>

        <DotsRow role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((s, index) => (
            <SlideDot
              key={s.id}
              type="button"
              role="tab"
              aria-selected={activeSlide === index}
              aria-label={`Go to slide ${index + 1}`}
              $active={activeSlide === index}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </DotsRow>
      </HeroWrapper>

      {/* 1B. CAPABILITY BREADTH STRIP */}
      <TrustStrip aria-label="Core capabilities overview">
        <Container>
          <TrustGrid>
            <TrustItem>
              <span>
                <FiLayers size={19} aria-hidden="true" />
              </span>
              <div>
                <strong>15 Specialized Divisions</strong>
                <small>Tech, design, AI, security &amp; printing</small>
              </div>
            </TrustItem>
            <TrustItem>
              <span>
                <FiCompass size={19} aria-hidden="true" />
              </span>
              <div>
                <strong>Tailored to Your Stage</strong>
                <small>SMEs, founders, schools &amp; creators</small>
              </div>
            </TrustItem>
            <TrustItem>
              <span>
                <FiShield size={19} aria-hidden="true" />
              </span>
              <div>
                <strong>Transparent Scoping</strong>
                <small>Clear deliverables &amp; quote proposals</small>
              </div>
            </TrustItem>
            <TrustItem>
              <span>
                <FiMapPin size={19} aria-hidden="true" />
              </span>
              <div>
                <strong>Based in Ajah, Lagos</strong>
                <small>Serving Lagos &amp; remote clients</small>
              </div>
            </TrustItem>
          </TrustGrid>
        </Container>
      </TrustStrip>

      {/* 2. OVERVIEW + 2x2 STATS SECTION */}
      <Band $bg="surface">
        <Container>
          <OverviewGrid>
            <div data-aos="fade-up">
              <GoldEyebrow>Overview</GoldEyebrow>
              <DisplayH2>Your Partner in Digital Transformation</DisplayH2>
              <BodyCopy>
                As a <strong>custom software and digital solutions agency</strong>,{' '}
                <strong>Hartitudeh Tech Solutions</strong> builds tailored{' '}
                <strong>web applications</strong>, <strong>mobile apps</strong>, and{' '}
                <strong>brand identity systems</strong>. Our engineering and creative
                teams help businesses <strong>automate workflows</strong> and scale
                through <strong>high-performance digital engineering</strong>.
              </BodyCopy>
              <BodyCopy>
                From <strong>enterprise software platforms</strong> and{' '}
                <strong>e-commerce storefronts</strong> to{' '}
                <strong>promotional video production</strong> and{' '}
                <strong>premium corporate printing</strong>, we help startups, SMEs,
                and global organizations build a{' '}
                <strong>commanding market presence</strong>.
              </BodyCopy>
            </div>

            <StatsGrid data-aos="fade-up" data-aos-delay="100">
              <StatCard>
                <FiMonitor size={36} aria-hidden="true" />
                <strong>200+</strong>
                <span>Projects Completed</span>
              </StatCard>
              <StatCard>
                <FiSmartphone size={36} aria-hidden="true" />
                <strong>50+</strong>
                <span>Mobile Apps Built</span>
              </StatCard>
              <StatCard>
                <HiOutlineLightBulb size={38} aria-hidden="true" />
                <strong>15+</strong>
                <span>Years Experience</span>
              </StatCard>
              <StatCard>
                <FiCode size={36} aria-hidden="true" />
                <strong>100%</strong>
                <span>Client Satisfaction</span>
              </StatCard>
            </StatsGrid>
          </OverviewGrid>
        </Container>
      </Band>

      {/* 3. SERVICES SECTION (2x2 FLAGSHIP + ACADEMY/CONSULTANCY STRIP) */}
      <Band $bg="white" id="services">
        <Container>
          <CenteredHeader data-aos="fade-up">
            <GoldEyebrow>Our Services</GoldEyebrow>
            <DisplayH2>What We Offer</DisplayH2>
          </CenteredHeader>

          <ServicesGrid>
            {FLAGSHIP_SERVICES.map((svc, idx) => (
              <ServiceCard
                key={svc.title}
                data-aos="fade-up"
                data-aos-delay={idx * 70}
              >
                <BlueCyanBadge>{svc.icon}</BlueCyanBadge>
                <ServiceTitle>{svc.title}</ServiceTitle>
                <ServiceDesc>{svc.desc}</ServiceDesc>
                <BulletList>
                  {svc.bullets.map((b) => (
                    <li key={b}>
                      <FiCheckCircle size={16} aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </BulletList>
                <ServiceExploreLink href={svc.href}>
                  Explore Service <FiArrowRight size={15} aria-hidden="true" />
                </ServiceExploreLink>
              </ServiceCard>
            ))}
          </ServicesGrid>

          <AllServicesHeading data-aos="fade-up">
            <div>
              <GoldEyebrow>Full Capabilities Directory</GoldEyebrow>
              <h3>All {services.length} Services We Render</h3>
            </div>
            <Link
              href="/services"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontWeight: 700,
                color: tokens.colors.gold,
                fontSize: '0.94rem',
              }}
            >
              Search &amp; Filter All Services <FiArrowRight size={16} />
            </Link>
          </AllServicesHeading>

          <AllServicesGrid>
            {services.map((svc, idx) => (
              <MiniServiceTile
                key={svc.id}
                href={`/services/${svc.slug}`}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 50, 150)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: tokens.colors.goldSoft,
                      border: `1px solid ${tokens.colors.goldBorder}`,
                      color: tokens.colors.gold,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ServiceIcon iconKey={svc.iconKey} size={18} />
                  </span>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: tokens.colors.textMuted,
                    }}
                  >
                    {String(svc.sortOrder).padStart(2, '0')} &bull; {svc.capabilities.length} items
                  </span>
                </div>
                <strong
                  style={{
                    fontFamily: tokens.fonts.display,
                    fontSize: '1.08rem',
                    color: tokens.colors.navy,
                  }}
                >
                  {svc.title}
                </strong>
                <span
                  style={{
                    fontSize: '0.84rem',
                    color: tokens.colors.textMuted,
                    lineHeight: 1.55,
                  }}
                >
                  {svc.capabilities.slice(0, 3).join(' • ')}
                </span>
              </MiniServiceTile>
            ))}
          </AllServicesGrid>

          <ExtraPillarsBar data-aos="fade-up">
            <ExtraPillarLink href="/academy">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <FiBookOpen size={24} color={tokens.colors.amber} />
                <div>
                  <strong>Tech Academy &amp; Training</strong>
                  <small>
                    Hands-on coding, graphic design, video editing &amp; digital skills
                  </small>
                </div>
              </div>
              <FiArrowRight size={19} color={tokens.colors.amber} />
            </ExtraPillarLink>

            <ExtraPillarLink href="/services/tech-consultancy">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <FiCompass size={24} color={tokens.colors.cyan} />
                <div>
                  <strong>IT Consultancy &amp; Digital Solutions</strong>
                  <small>
                    Technology advisory, digital strategy &amp; systems support
                  </small>
                </div>
              </div>
              <FiArrowRight size={19} color={tokens.colors.cyan} />
            </ExtraPillarLink>
          </ExtraPillarsBar>
        </Container>
      </Band>

      {/* 4. PORTFOLIO SECTION (3x2 GRID WITH HOVER OVERLAYS) */}
      <Band $bg="surface">
        <Container>
          <CenteredHeader data-aos="fade-up">
            <GoldEyebrow>Our Work</GoldEyebrow>
            <DisplayH2>Our Portfolio</DisplayH2>
            <p>
              Explore our <strong>custom software projects</strong>,{' '}
              <strong>corporate brand identities</strong>,{' '}
              <strong>video productions</strong>, and digital experiences engineered to
              solve real business challenges.
            </p>
          </CenteredHeader>

          <PortfolioGrid>
            {PORTFOLIO_SHOWCASE.map((item, idx) => (
              <PortfolioCard
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 60, 240)}
              >
                <PortfolioImageBox>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <PortfolioOverlay>
                    <OverlayActionBtn
                      type="button"
                      onClick={() => setSelectedPortfolio(item)}
                    >
                      {item.actionType === 'website' ? (
                        <>
                          <FiExternalLink size={15} /> Visit Website
                        </>
                      ) : (
                        <>
                          <FiImage size={15} /> View in Gallery
                        </>
                      )}
                    </OverlayActionBtn>
                  </PortfolioOverlay>
                </PortfolioImageBox>
                <PortfolioCaption>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </PortfolioCaption>
              </PortfolioCard>
            ))}
          </PortfolioGrid>

          <div style={{ textAlign: 'center', marginTop: 48 }} data-aos="fade-up">
            <GoldSolidCta href="/portfolio" style={{ marginTop: 0, padding: '14px 32px' }}>
              View All Portfolio <FiArrowRight size={17} aria-hidden="true" />
            </GoldSolidCta>
          </div>
        </Container>
      </Band>

      {/* 5. FAQ SECTION (6 COLLAPSIBLE ACCORDION ITEMS) */}
      <Band $bg="surface" style={{ paddingTop: 20 }}>
        <Container>
          <CenteredHeader data-aos="fade-up">
            <GoldEyebrow>Got Questions?</GoldEyebrow>
            <DisplayH2>Frequently Asked Questions</DisplayH2>
          </CenteredHeader>

          <FaqWrap data-aos="fade-up">
            {LANDING_FAQS.map((faq, idx) => (
              <Accordion
                key={faq.question}
                expanded={expandedFaq === idx}
                onChange={(_e, isExpanded) => setExpandedFaq(isExpanded ? idx : false)}
                disableGutters
                sx={{
                  borderRadius: '14px !important',
                  border: `1px solid ${tokens.colors.border}`,
                  backgroundColor: tokens.colors.white,
                  mb: 1.75,
                  boxShadow: 'none',
                  '&:before': { display: 'none' },
                }}
              >
                <AccordionSummary
                  expandIcon={<FiChevronDown size={20} color={tokens.colors.navy} />}
                  aria-controls={`landing-faq-${idx}-content`}
                  id={`landing-faq-${idx}-header`}
                  sx={{ px: 3, py: 1 }}
                >
                  <span
                    style={{
                      fontFamily: tokens.fonts.heading,
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      color: tokens.colors.navy,
                    }}
                  >
                    {faq.question}
                  </span>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 2.5, pt: 0 }}>
                  <p
                    style={{
                      color: tokens.colors.textMuted,
                      lineHeight: 1.74,
                      fontSize: '0.96rem',
                    }}
                  >
                    <RichText text={faq.answer} />
                  </p>
                </AccordionDetails>
              </Accordion>
            ))}
          </FaqWrap>
        </Container>
      </Band>

      {/* 5B. MEET OUR TEAM SECTION */}
      <TeamSection tone="white" showFullPageLink compactHeader />

      {/* 6. WHY CHOOSE US + READY TO START CTA */}
      <Band $bg="surface">
        <Container>
          <WhySplit>
            <div data-aos="fade-up">
              <GoldEyebrow>Why Choose Us</GoldEyebrow>
              <DisplayH2>Excellence in Every Pixel</DisplayH2>
              <WhyChecklist>
                {WHY_CHOOSE_ITEMS.map((item) => (
                  <li key={item}>
                    <GoldCheckCircle>
                      <FiCheckCircle size={15} aria-hidden="true" />
                    </GoldCheckCircle>
                    <span>{item}</span>
                  </li>
                ))}
              </WhyChecklist>
            </div>

            <ReadyCard data-aos="fade-up" data-aos-delay="100">
              <h3>Ready to Start?</h3>
              <p>
                Whether you are launching a <strong>custom web platform</strong>,
                building a <strong>mobile application</strong>, or elevating your{' '}
                <strong>brand identity</strong>, our team is ready to bring your vision
                to life.
              </p>
              <GoldSolidCta href="/contact">
                Contact Tech Solutions <FiArrowRight size={17} aria-hidden="true" />
              </GoldSolidCta>
              <div style={{ marginTop: 14 }}>
                <Link
                  href="/request-a-quote"
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: tokens.colors.electricBlue,
                  }}
                >
                  Or request a structured project quote →
                </Link>
              </div>
            </ReadyCard>
          </WhySplit>
        </Container>
      </Band>

      {/* Interactive Portfolio Lightbox Modal */}
      <Dialog
        open={Boolean(selectedPortfolio)}
        onClose={() => setSelectedPortfolio(null)}
        maxWidth="md"
        fullWidth
        aria-label="Portfolio project preview"
      >
        {selectedPortfolio && (
          <div style={{ position: 'relative', background: tokens.colors.navyDeep }}>
            <IconButton
              aria-label="Close project preview"
              onClick={() => setSelectedPortfolio(null)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                backgroundColor: 'rgba(2, 8, 23, 0.78)',
                color: '#fff',
                '&:hover': { backgroundColor: tokens.colors.gold, color: '#020817' },
              }}
            >
              <FiX size={20} />
            </IconButton>
            <div style={{ position: 'relative', aspectRatio: '16 / 10', width: '100%' }}>
              <Image
                src={selectedPortfolio.image}
                alt={selectedPortfolio.title}
                fill
                sizes="90vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div
              style={{
                padding: '22px 26px',
                background: tokens.colors.navy,
                color: tokens.colors.white,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 18,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ maxWidth: 520 }}>
                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: tokens.colors.amber,
                  }}
                >
                  {selectedPortfolio.category}
                </span>
                <h3
                  style={{
                    fontFamily: tokens.fonts.display,
                    fontSize: '1.35rem',
                    marginTop: 4,
                  }}
                >
                  {selectedPortfolio.title}
                </h3>
                <p
                  style={{
                    marginTop: 6,
                    fontSize: '0.9rem',
                    color: tokens.colors.textOnDarkMuted,
                  }}
                >
                  {selectedPortfolio.summary}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <GoldSolidCta
                  href={`/request-a-quote?service=${encodeURIComponent(
                    selectedPortfolio.serviceParam
                  )}`}
                  style={{ marginTop: 0 }}
                  onClick={() => setSelectedPortfolio(null)}
                >
                  Request Similar Project <FiArrowRight size={15} />
                </GoldSolidCta>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
