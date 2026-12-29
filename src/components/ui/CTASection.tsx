'use client';

import React from 'react';
import styled from 'styled-components';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import {
  Container,
  Eyebrow,
  OutlineLightButtonLink,
  PrimaryButtonLink,
} from './Primitives';
import { buildWhatsAppUrl, WHATSAPP_DEFAULT_NUMBER } from '@/lib/utils/whatsapp';
import { RichText } from './RichText';

const Band = styled.section`
  padding: 84px 0;
  background-color: ${tokens.colors.white};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 56px 0;
  }
`;

const Panel = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: ${tokens.radii.xl};
  background: ${tokens.gradients.purpleBanner};
  background-image: radial-gradient(
      circle at 90% 12%,
      rgba(198, 137, 16, 0.26),
      transparent 48%
    ),
    radial-gradient(circle at 10% 88%, rgba(55, 10, 118, 0.55), transparent 46%),
    ${tokens.gradients.purpleBanner};
  padding: 64px 56px;
  color: ${tokens.colors.white};
  border: 1px solid rgba(198, 137, 16, 0.25);
  box-shadow: ${tokens.shadows.lg};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 40px 24px;
  }
`;

const GridLayout = styled.div`
  display: grid;
  grid-template-columns: 1.4fr auto;
  gap: 32px;
  align-items: center;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const Heading = styled.h2`
  font-size: clamp(1.75rem, 3.2vw, 2.5rem);
  font-weight: 800;
  margin-top: 16px;
  color: ${tokens.colors.white};
  line-height: 1.18;
`;

const Copy = styled.p`
  font-size: 1.04rem;
  color: ${tokens.colors.textOnDarkMuted};
  margin-top: 14px;
  max-width: 620px;
  line-height: 1.72;

  strong {
    color: ${tokens.colors.white};
    font-weight: 600;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`;

export function CTASection({
  eyebrow = 'Start a Conversation',
  title = 'Have an idea in mind? Let’s bring it to life.',
  description = 'Tell us what you are building, and let’s explore how **HARTITUDEH TECH SOLUTIONS** can help with **technology**, **creative design**, **media production**, **print**, or **practical training**.',
  primaryHref = '/request-a-quote',
  primaryLabel = 'Request a Quote',
  secondaryHref = '/contact',
  secondaryLabel = 'Contact Our Team',
  whatsappNumber = WHATSAPP_DEFAULT_NUMBER,
  whatsappContext = 'Hello HARTITUDEH TECH SOLUTIONS, I would like to discuss a project.',
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  whatsappNumber?: string;
  whatsappContext?: string;
}) {
  return (
    <Band>
      <Container>
        <Panel data-aos="fade-up">
          <GridLayout>
            <div>
              <Eyebrow $onDark>{eyebrow}</Eyebrow>
              <Heading>{title}</Heading>
              <Copy>
                <RichText text={description} onDark />
              </Copy>
            </div>
            <Actions>
              <PrimaryButtonLink href={primaryHref}>
                {primaryLabel} <FiArrowRight size={18} aria-hidden="true" />
              </PrimaryButtonLink>
              <OutlineLightButtonLink href={secondaryHref}>
                {secondaryLabel}
              </OutlineLightButtonLink>
              <OutlineLightButtonLink
                href={buildWhatsAppUrl(whatsappNumber, whatsappContext)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiMessageCircle size={18} aria-hidden="true" /> WhatsApp
              </OutlineLightButtonLink>
            </Actions>
          </GridLayout>
        </Panel>
      </Container>
    </Band>
  );
}
