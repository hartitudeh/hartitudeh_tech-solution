'use client';

import React from 'react';
import styled from 'styled-components';
import { tokens } from '@/styles/tokens';
import {
  CardSurface,
  Container,
  Eyebrow,
  PageHeroBand,
  PageHeroSubtitle,
  PageHeroTitle,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RichText } from '@/components/ui/RichText';

const LegalBox = styled(CardSurface)`
  max-width: 860px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 28px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 24px;
  }
`;

export function LegalPageClient({
  eyebrow,
  title,
  subtitle,
  sections,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: Array<{ heading: string; body: string }>;
}) {
  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: title }]} />
          <Eyebrow $onDark>{eyebrow}</Eyebrow>
          <PageHeroTitle>{title}</PageHeroTitle>
          <PageHeroSubtitle>
            <RichText text={subtitle} onDark />
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <LegalBox>
            {sections.map((sec) => (
              <div key={sec.heading}>
                <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 8 }}>
                  {sec.heading}
                </h2>
                <p style={{ color: tokens.colors.textMuted, lineHeight: 1.78 }}>
                  <RichText text={sec.body} />
                </p>
              </div>
            ))}
          </LegalBox>
        </Container>
      </Section>
    </>
  );
}
