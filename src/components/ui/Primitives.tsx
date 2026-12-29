'use client';

import React from 'react';
import Link from 'next/link';
import styled, { css } from 'styled-components';
import {
  FiBarChart2,
  FiBookOpen,
  FiCloud,
  FiCode,
  FiCompass,
  FiCpu,
  FiLayers,
  FiLink2,
  FiPenTool,
  FiPrinter,
  FiShield,
  FiShoppingBag,
  FiSmartphone,
  FiTrendingUp,
  FiVideo,
  FiWifi,
  FiZap,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';

export const Container = styled.div`
  width: 100%;
  max-width: ${tokens.layout.maxWidth};
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 0 18px;
  }
`;

export const Section = styled.section<{
  $tone?: 'white' | 'surface' | 'navy';
  $compact?: boolean;
}>`
  padding: ${({ $compact }) => ($compact ? '56px 0' : '92px 0')};
  background-color: ${({ $tone = 'white' }) => {
    if ($tone === 'surface') return tokens.colors.surface;
    if ($tone === 'navy') return tokens.colors.navy;
    return tokens.colors.white;
  }};
  color: ${({ $tone }) =>
    $tone === 'navy' ? tokens.colors.textOnDark : tokens.colors.textPrimary};
  position: relative;

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: ${({ $compact }) => ($compact ? '44px 0' : '64px 0')};
  }
`;

export const Eyebrow = styled.span<{ $onDark?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 6px 13px;
  border-radius: ${tokens.radii.pill};
  background-color: ${({ $onDark }) =>
    $onDark ? 'rgba(251, 191, 36, 0.15)' : tokens.colors.goldSoft};
  color: ${({ $onDark }) =>
    $onDark ? tokens.colors.amberLight : tokens.colors.gold};
  border: 1px solid
    ${({ $onDark }) =>
      $onDark ? 'rgba(251, 191, 36, 0.40)' : tokens.colors.goldBorder};
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-family: ${tokens.fonts.body};
  font-weight: 600;
  font-size: 0.96rem;
  padding: 13px 24px;
  border-radius: ${tokens.radii.sm};
  cursor: pointer;
  transition: transform 180ms ease, background-color 180ms ease, border-color 180ms ease,
    box-shadow 180ms ease, color 180ms ease;
  white-space: nowrap;
  text-decoration: none;

  &:active {
    transform: translateY(1px);
  }
`;

export const PrimaryButtonLink = styled(Link)`
  ${buttonBase}
  background: ${tokens.gradients.goldCta};
  color: ${tokens.colors.white};
  border: 1.5px solid ${tokens.colors.gold};

  &:hover {
    box-shadow: ${tokens.shadows.goldGlow};
    filter: brightness(1.04);
    transform: translateY(-1px);
  }
`;

export const SecondaryButtonLink = styled(Link)`
  ${buttonBase}
  background-color: transparent;
  color: ${tokens.colors.gold};
  border: 2px solid ${tokens.colors.gold};

  &:hover {
    background-color: ${tokens.colors.gold};
    color: ${tokens.colors.white};
    transform: translateY(-1px);
  }
`;

export const OutlineLightButtonLink = styled(Link)`
  ${buttonBase}
  background-color: rgba(255, 255, 255, 0.06);
  color: ${tokens.colors.white};
  border: 1.5px solid rgba(255, 255, 255, 0.26);

  &:hover {
    background-color: rgba(255, 255, 255, 0.14);
    border-color: rgba(255, 255, 255, 0.52);
    transform: translateY(-1px);
  }
`;

export const CardSurface = styled.div<{ $interactive?: boolean }>`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.lg};
  box-shadow: ${tokens.shadows.xs};
  transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;

  ${({ $interactive }) =>
    $interactive &&
    css`
      &:hover {
        transform: translateY(-4px);
        box-shadow: ${tokens.shadows.goldHover};
        border-color: rgba(198, 137, 16, 0.45);
      }
    `}
`;

export const PageHeroBand = styled.section`
  background-color: ${tokens.colors.navyDeep};
  background-image: radial-gradient(
      circle at 86% 18%,
      rgba(198, 137, 16, 0.2),
      transparent 44%
    ),
    radial-gradient(circle at 14% 85%, rgba(55, 10, 118, 0.45), transparent 46%),
    linear-gradient(135deg, #020617 0%, #19013b 100%);
  color: ${tokens.colors.white};
  padding: 72px 0 68px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 52px 0 48px;
  }
`;

export const PageHeroTitle = styled.h1`
  font-size: clamp(2rem, 4vw, 3.15rem);
  font-weight: 800;
  color: ${tokens.colors.white};
  margin-top: 16px;
  max-width: 780px;
  line-height: 1.14;
`;

export const PageHeroSubtitle = styled.p`
  font-size: 1.08rem;
  color: ${tokens.colors.textOnDarkMuted};
  margin-top: 16px;
  max-width: 680px;
  line-height: 1.72;

  strong {
    color: ${tokens.colors.white};
    font-weight: 600;
  }
`;

export const PlaceholderNotice = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: ${tokens.radii.sm};
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #92400e;
  font-size: 0.78rem;
  font-weight: 600;
`;

export function ServiceIcon({
  iconKey,
  size = 22,
}: {
  iconKey: string;
  size?: number;
}) {
  switch (iconKey) {
    case 'code':
      return <FiCode size={size} aria-hidden="true" />;
    case 'software':
      return <FiCpu size={size} aria-hidden="true" />;
    case 'mobile':
      return <FiSmartphone size={size} aria-hidden="true" />;
    case 'palette':
      return <FiPenTool size={size} aria-hidden="true" />;
    case 'marketing':
      return <FiTrendingUp size={size} aria-hidden="true" />;
    case 'ai':
      return <FiZap size={size} aria-hidden="true" />;
    case 'security':
      return <FiShield size={size} aria-hidden="true" />;
    case 'network':
      return <FiWifi size={size} aria-hidden="true" />;
    case 'academy':
      return <FiBookOpen size={size} aria-hidden="true" />;
    case 'cloud':
      return <FiCloud size={size} aria-hidden="true" />;
    case 'consultancy':
      return <FiCompass size={size} aria-hidden="true" />;
    case 'data':
      return <FiBarChart2 size={size} aria-hidden="true" />;
    case 'video':
      return <FiVideo size={size} aria-hidden="true" />;
    case 'ecommerce':
      return <FiShoppingBag size={size} aria-hidden="true" />;
    case 'blockchain':
      return <FiLink2 size={size} aria-hidden="true" />;
    case 'print':
      return <FiPrinter size={size} aria-hidden="true" />;
    default:
      return <FiLayers size={size} aria-hidden="true" />;
  }
}
