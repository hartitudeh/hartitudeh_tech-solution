'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import TextField from '@mui/material/TextField';
import {
  FiArrowRight,
  FiClock,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { tokens } from '@/styles/tokens';
import type { SiteSettings } from '@/types';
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
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.25fr;
  gap: 32px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid ${tokens.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const InfoIcon = styled.span`
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: ${tokens.colors.electricBlueSoft};
  color: ${tokens.colors.electricBlue};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const RowTwo = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export function ContactPageClient({ settings }: { settings: SiteSettings }) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'CONTACT',
          name,
          email,
          phone,
          subject,
          message,
          consent,
          source: '/contact',
          websiteHoneypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || 'Please check the form fields and try again.');
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setSubmitting(false);
        return;
      }
      router.push(`/thank-you?type=contact&ref=${encodeURIComponent(json.data.id)}`);
    } catch {
      setError('Unable to send message right now. Please try again or reach us via WhatsApp.');
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <Eyebrow $onDark>Contact Us</Eyebrow>
          <PageHeroTitle>Let’s Talk About How We Can Help</PageHeroTitle>
          <PageHeroSubtitle>
            Reach out for <strong>general enquiries</strong>,{' '}
            <strong>consultations</strong>, or studio directions in{' '}
            <strong>Ajah, Lagos</strong>. Looking for a structured project proposal?
            Use our{' '}
            <Link
              href="/request-a-quote"
              style={{ color: tokens.colors.teal, textDecoration: 'underline', fontWeight: 600 }}
            >
              Request a Quote
            </Link>{' '}
            form.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <ContactGrid>
            <CardSurface style={{ padding: 30 }}>
              <h2 style={{ fontSize: '1.35rem', color: tokens.colors.navy, marginBottom: 8 }}>
                Direct Contact Details
              </h2>
              <p style={{ fontSize: '0.92rem', color: tokens.colors.textMuted, marginBottom: 14 }}>
                Verified <strong>office address</strong>, <strong>phone lines</strong>,
                email, and <strong>WhatsApp</strong> for HARTITUDEH TECH SOLUTIONS.
              </p>

              <InfoItem>
                <InfoIcon>
                  <FiMapPin size={19} />
                </InfoIcon>
                <div>
                  <strong style={{ display: 'block', color: tokens.colors.navy }}>
                    Office Location
                  </strong>
                  <p style={{ fontSize: '0.92rem', color: tokens.colors.textMuted, marginTop: 3 }}>
                    {settings.address}
                  </p>
                  <a
                    href={settings.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      marginTop: 6,
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: tokens.colors.electricBlue,
                    }}
                  >
                    Open Google Maps Directions <FiExternalLink size={13} />
                  </a>
                </div>
              </InfoItem>

              <InfoItem>
                <InfoIcon>
                  <FiPhone size={19} />
                </InfoIcon>
                <div>
                  <strong style={{ display: 'block', color: tokens.colors.navy }}>
                    Phone Lines
                  </strong>
                  <p style={{ fontSize: '0.94rem', color: tokens.colors.textPrimary, marginTop: 3 }}>
                    <a href={`tel:${settings.primaryPhone}`}>{settings.primaryPhone}</a>
                    {settings.secondaryPhone && (
                      <>
                        {' / '}
                        <a href={`tel:${settings.secondaryPhone}`}>
                          {settings.secondaryPhone}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </InfoItem>

              <InfoItem>
                <InfoIcon>
                  <FiMail size={19} />
                </InfoIcon>
                <div>
                  <strong style={{ display: 'block', color: tokens.colors.navy }}>
                    Email
                  </strong>
                  <p style={{ fontSize: '0.94rem', color: tokens.colors.textPrimary, marginTop: 3 }}>
                    <a href={`mailto:${settings.email}`}>{settings.email}</a>
                  </p>
                </div>
              </InfoItem>

              <InfoItem>
                <InfoIcon>
                  <FiClock size={19} />
                </InfoIcon>
                <div>
                  <strong style={{ display: 'block', color: tokens.colors.navy }}>
                    Working Hours
                  </strong>
                  <p style={{ fontSize: '0.9rem', color: tokens.colors.textMuted, marginTop: 3 }}>
                    {settings.businessHours}
                  </p>
                </div>
              </InfoItem>

              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello HARTITUDEH TECH SOLUTIONS, I am reaching out from your Contact page.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  marginTop: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  padding: '13px 18px',
                  borderRadius: 10,
                  background: '#15803D',
                  color: '#FFFFFF',
                  fontWeight: 600,
                }}
              >
                <FaWhatsapp size={20} /> Start WhatsApp Chat
              </a>
            </CardSurface>

            <CardSurface style={{ padding: 32 }}>
              <h2 style={{ fontSize: '1.35rem', color: tokens.colors.navy, marginBottom: 6 }}>
                Send a General Enquiry
              </h2>
              <p style={{ fontSize: '0.93rem', color: tokens.colors.textMuted, marginBottom: 22 }}>
                Keep it short—share your <strong>question or project idea</strong> and
                how best to reach you.
              </p>

              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {error && <Alert severity="error">{error}</Alert>}

                <input
                  type="text"
                  name="websiteHoneypot"
                  value={websiteHoneypot}
                  onChange={(e) => setWebsiteHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: 'absolute', left: '-9999px' }}
                />

                <TextField
                  required
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  error={Boolean(fieldErrors.name)}
                  helperText={fieldErrors.name}
                />

                <RowTwo>
                  <TextField
                    required
                    type="email"
                    label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={Boolean(fieldErrors.email)}
                    helperText={fieldErrors.email}
                  />
                  <TextField
                    required
                    label="Phone / WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    error={Boolean(fieldErrors.phone)}
                    helperText={fieldErrors.phone}
                  />
                </RowTwo>

                <TextField
                  required
                  label="Subject"
                  placeholder="e.g. Website enquiry, partnership, or academy question"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  error={Boolean(fieldErrors.subject)}
                  helperText={fieldErrors.subject}
                />

                <TextField
                  required
                  multiline
                  rows={5}
                  label="Message"
                  placeholder="Tell us how we can assist you..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  error={Boolean(fieldErrors.message)}
                  helperText={fieldErrors.message}
                />

                <div>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                      />
                    }
                    label={
                      <span style={{ fontSize: '0.88rem', color: tokens.colors.textMuted }}>
                        I consent to HARTITUDEH TECH SOLUTIONS processing my enquiry in
                        line with the{' '}
                        <Link
                          href="/privacy-policy"
                          style={{ color: tokens.colors.electricBlue, textDecoration: 'underline' }}
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    }
                  />
                  {fieldErrors.consent && (
                    <FormHelperText error>{fieldErrors.consent}</FormHelperText>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={submitting}
                  endIcon={<FiArrowRight size={17} />}
                  sx={{ py: 1.5 }}
                >
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </Button>
              </form>
            </CardSurface>
          </ContactGrid>
        </Container>
      </Section>
    </>
  );
}
