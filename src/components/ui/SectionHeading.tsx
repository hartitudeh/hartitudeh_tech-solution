'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { FiArrowRight } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import { Eyebrow } from './Primitives';
import { RichText } from './RichText';

const Wrapper = styled.div<{ $align: 'left' | 'center' }>`
  display: flex;
  flex-direction: column;
  align-items: ${({ $align }) => ($align === 'center' ? 'center' : 'flex-start')};
  text-align: ${({ $align }) => $align};
  margin-bottom: 48px;
  gap: 14px;

  @media (max-width: ${tokens.breakpoints.md}) {
    margin-bottom: 34px;
  }
`;

const HeaderRow = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
`;

const Title = styled.h2<{ $onDark?: boolean }>`
  font-size: clamp(1.7rem, 3.1vw, 2.45rem);
  font-weight: 800;
  color: ${({ $onDark }) => ($onDark ? tokens.colors.white : tokens.colors.navy)};
  max-width: 720px;
`;

const Subtitle = styled.p<{ $onDark?: boolean }>`
  font-size: 1.04rem;
  color: ${({ $onDark }) =>
    $onDark ? tokens.colors.textOnDarkMuted : tokens.colors.textMuted};
  max-width: 650px;
  line-height: 1.7;
`;

const ActionLink = styled(Link)<{ $onDark?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 0.95rem;
  color: ${({ $onDark }) =>
    $onDark ? tokens.colors.teal : tokens.colors.electricBlue};
  transition: gap 180ms ease;

  &:hover {
    gap: 12px;
  }
`;

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  onDark = false,
  actionHref,
  actionLabel,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
  actionHref?: string;
  actionLabel?: string;
}) {
  if (actionHref && actionLabel && align === 'left') {
    return (
      <Wrapper $align="left" data-aos="fade-up">
        {eyebrow && <Eyebrow $onDark={onDark}>{eyebrow}</Eyebrow>}
        <HeaderRow>
          <div>
            <Title $onDark={onDark}>{title}</Title>
            {subtitle && (
              <Subtitle $onDark={onDark} style={{ marginTop: 12 }}>
                <RichText text={subtitle} onDark={onDark} />
              </Subtitle>
            )}
          </div>
          <ActionLink href={actionHref} $onDark={onDark}>
            {actionLabel} <FiArrowRight size={17} aria-hidden="true" />
          </ActionLink>
        </HeaderRow>
      </Wrapper>
    );
  }

  return (
    <Wrapper $align={align} data-aos="fade-up">
      {eyebrow && <Eyebrow $onDark={onDark}>{eyebrow}</Eyebrow>}
      <Title $onDark={onDark}>{title}</Title>
      {subtitle && (
        <Subtitle $onDark={onDark}>
          <RichText text={subtitle} onDark={onDark} />
        </Subtitle>
      )}
    </Wrapper>
  );
}
