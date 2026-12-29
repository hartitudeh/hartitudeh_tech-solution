'use client';

import React from 'react';
import styled from 'styled-components';
import { FiCheckCircle, FiHome, FiLayers } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { tokens } from '@/styles/tokens';
import type { SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  PrimaryButtonLink,
  SecondaryButtonLink,
  Section,
} from '@/components/ui/Primitives';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';
import { RichText } from '@/components/ui/RichText';

const ConfirmCard = styled(CardSurface)`
  max-width: 680px;
  margin: 0 auto;
  padding: 48px 36px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 32px 22px;
  }
`;

export function ThankYouClient({
  type,
  referenceId,
  settings,
}: {
  type: string;
  referenceId: string;
  settings: SiteSettings;
}) {
  const copyMap: Record<string, { heading: string; detail: string }> = {
    quote: {
      heading: 'Your Project Quote Request Has Been Received',
      detail:
        'Thank you for sharing your brief with **HARTITUDEH TECH SOLUTIONS**. Our team will review your **project scope** and follow up via your **preferred contact method**.',
    },
    academy: {
      heading: 'Your Tech Academy Interest Is Registered',
      detail:
        'Thank you for your interest in learning with us. Our **Tech Academy coordinator** will contact you with confirmed **cohort dates**, **schedule options**, and **approved fee details**.',
    },
    contact: {
      heading: 'Thank You for Reaching Out',
      detail:
        'We have securely received your message and notified the **HARTITUDEH TECH SOLUTIONS** team. We will get back to you **promptly**.',
    },
  };

  const active = copyMap[type] || copyMap.contact;

  return (
    <Section $tone="surface">
      <Container>
        <ConfirmCard>
          <span
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: tokens.colors.tealSoft,
              color: tokens.colors.tealDark,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FiCheckCircle size={32} />
          </span>

          <h1 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', color: tokens.colors.navy }}>
            {active.heading}
          </h1>
          <p style={{ color: tokens.colors.textMuted, lineHeight: 1.72, maxWidth: 540 }}>
            <RichText text={active.detail} />
          </p>

          {referenceId && (
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                background: tokens.colors.surface,
                border: `1px solid ${tokens.colors.border}`,
                fontSize: '0.88rem',
                color: tokens.colors.navy,
              }}
            >
              Reference ID: <strong>{referenceId}</strong>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
              marginTop: 12,
            }}
          >
            <PrimaryButtonLink href="/">
              <FiHome size={16} /> Back to Home
            </PrimaryButtonLink>
            <SecondaryButtonLink href="/services">
              <FiLayers size={16} /> Explore Services
            </SecondaryButtonLink>
            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                `Hello HARTITUDEH TECH SOLUTIONS, I just submitted an enquiry${
                  referenceId ? ` (Ref: ${referenceId})` : ''
                } on your website.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 20px',
                borderRadius: 8,
                background: '#15803D',
                color: '#FFFFFF',
                fontWeight: 600,
              }}
            >
              <FaWhatsapp size={18} /> Follow Up on WhatsApp
            </a>
          </div>
        </ConfirmCard>
      </Container>
    </Section>
  );
}
