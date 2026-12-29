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
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import {
  FiArrowRight,
  FiCheckCircle,
  FiPaperclip,
  FiShield,
  FiX,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Service, SiteSettings } from '@/types';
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
import {
  ALLOWED_ATTACHMENT_TYPES,
  MAX_ATTACHMENT_BYTES,
} from '@/lib/security/rateLimit';

const QuoteGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 0.85fr;
  gap: 32px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const RowTwo = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const UploadBox = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1.5px dashed ${tokens.colors.borderStrong};
  background: ${tokens.colors.surface};
  cursor: pointer;
  font-size: 0.9rem;
  color: ${tokens.colors.navy};
  transition: border-color 150ms ease;

  &:hover {
    border-color: ${tokens.colors.electricBlue};
  }
`;

export function QuotePageClient({
  services,
  preselectedService,
  settings,
}: {
  services: Service[];
  preselectedService: string;
  settings: SiteSettings;
}) {
  const router = useRouter();
  const serviceOptions = [
    ...services.map((s) => s.quoteServiceKey),
    'Multiple Services / Full Digital Package',
    'Tech Academy / Corporate Group Training',
  ];

  const matchedInitial =
    serviceOptions.find(
      (opt) => opt.toLowerCase() === preselectedService.trim().toLowerCase()
    ) ||
    services.find((s) => s.slug === preselectedService)?.quoteServiceKey ||
    serviceOptions[0];

  const [service, setService] = useState(matchedInitial);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('');
  const [preferredContact, setPreferredContact] = useState<'WhatsApp' | 'Phone Call' | 'Email'>('WhatsApp');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState<{
    name: string;
    size: number;
    type: string;
  } | null>(null);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setAttachmentError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setAttachmentError('File must be 5 MB or smaller.');
      setAttachment(null);
      return;
    }
    if (!ALLOWED_ATTACHMENT_TYPES.includes(file.type)) {
      setAttachmentError('Allowed formats: PDF, DOC, DOCX, PNG, JPG, WEBP.');
      setAttachment(null);
      return;
    }
    setAttachment({ name: file.name, size: file.size, type: file.type });
  }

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
          type: 'QUOTE',
          name,
          organization,
          email,
          phone,
          service,
          subject: `Quote Request: ${service}`,
          budgetRange,
          timeline,
          preferredContact,
          attachmentName: attachment?.name,
          attachmentSize: attachment?.size,
          attachmentType: attachment?.type,
          message,
          consent,
          source: preselectedService
            ? `/request-a-quote?service=${preselectedService}`
            : '/request-a-quote',
          websiteHoneypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || 'Please review the highlighted fields.');
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setSubmitting(false);
        return;
      }
      router.push(`/thank-you?type=quote&ref=${encodeURIComponent(json.data.id)}`);
    } catch {
      setError('Network error submitting quote request. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Request a Quote' }]}
          />
          <Eyebrow $onDark>Project Enquiry</Eyebrow>
          <PageHeroTitle>Tell Us About Your Project</PageHeroTitle>
          <PageHeroSubtitle>
            Share your <strong>project summary</strong> below. Detailed{' '}
            <strong>budget</strong> and <strong>timeline</strong> fields are
            optional—we will review your requirements and follow up promptly with{' '}
            <strong>clear next steps</strong>.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <QuoteGrid>
            <CardSurface style={{ padding: 32 }}>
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
                  select
                  required
                  label="Service Needed"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {serviceOptions.map((opt) => (
                    <MenuItem key={opt} value={opt}>
                      {opt}
                    </MenuItem>
                  ))}
                </TextField>

                <RowTwo>
                  <TextField
                    required
                    label="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={Boolean(fieldErrors.name)}
                    helperText={fieldErrors.name}
                  />
                  <TextField
                    label="Business / Organisation (Optional)"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                  />
                </RowTwo>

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

                <RowTwo>
                  <TextField
                    select
                    label="Estimated Budget Range (Optional)"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                  >
                    <MenuItem value="">Prefer to discuss</MenuItem>
                    <MenuItem value="Starter / Small Scope">Starter / Small Scope</MenuItem>
                    <MenuItem value="Growth / Business Scope">Growth / Business Scope</MenuItem>
                    <MenuItem value="Custom / Multi-Service Scope">Custom / Multi-Service Scope</MenuItem>
                  </TextField>

                  <TextField
                    select
                    label="Desired Timeline (Optional)"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <MenuItem value="">Flexible / To be discussed</MenuItem>
                    <MenuItem value="Urgent (1–2 Weeks)">Urgent (1–2 Weeks)</MenuItem>
                    <MenuItem value="Standard (3–6 Weeks)">Standard (3–6 Weeks)</MenuItem>
                    <MenuItem value="Longer-Term (2+ Months)">Longer-Term (2+ Months)</MenuItem>
                  </TextField>
                </RowTwo>

                <TextField
                  select
                  label="Preferred Contact Method"
                  value={preferredContact}
                  onChange={(e) =>
                    setPreferredContact(e.target.value as 'WhatsApp' | 'Phone Call' | 'Email')
                  }
                >
                  <MenuItem value="WhatsApp">WhatsApp</MenuItem>
                  <MenuItem value="Phone Call">Phone Call</MenuItem>
                  <MenuItem value="Email">Email</MenuItem>
                </TextField>

                <TextField
                  required
                  multiline
                  rows={5}
                  label="Project Summary"
                  placeholder="Describe what you want to achieve, key pages/features, print quantities, or any reference ideas..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  error={Boolean(fieldErrors.message)}
                  helperText={fieldErrors.message}
                />

                <div>
                  <UploadBox>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                      <FiPaperclip size={17} color={tokens.colors.electricBlue} />
                      {attachment
                        ? `${attachment.name} (${Math.max(1, Math.round(attachment.size / 1024))} KB)`
                        : 'Attach brief or reference file (Optional — PDF, DOCX, PNG, JPG max 5MB)'}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                    {attachment && (
                      <button
                        type="button"
                        aria-label="Remove attachment"
                        onClick={(ev) => {
                          ev.preventDefault();
                          setAttachment(null);
                        }}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          cursor: 'pointer',
                          color: tokens.colors.textMuted,
                        }}
                      >
                        <FiX size={16} />
                      </button>
                    )}
                  </UploadBox>
                  {attachmentError && (
                    <FormHelperText error>{attachmentError}</FormHelperText>
                  )}
                </div>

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
                        I agree to HARTITUDEH TECH SOLUTIONS reviewing my project brief
                        and contacting me in accordance with the{' '}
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
                  sx={{ py: 1.5, fontSize: '0.98rem' }}
                >
                  {submitting ? 'Submitting Quote Request...' : 'Submit Quote Request'}
                </Button>
              </form>
            </CardSurface>

            <CardSurface style={{ padding: 28 }}>
              <h2 style={{ fontSize: '1.22rem', color: tokens.colors.navy }}>
                How Quote Scoping Works
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 13,
                  fontSize: '0.92rem',
                  color: tokens.colors.textMuted,
                }}
              >
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiCheckCircle size={17} color={tokens.colors.teal} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>We review your <strong>project brief</strong> and clarify any open questions via your preferred channel.</span>
                </li>
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiCheckCircle size={17} color={tokens.colors.teal} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>You receive a <strong>clear written scope</strong> covering deliverables, timeline, and <strong>transparent pricing</strong>.</span>
                </li>
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiShield size={17} color={tokens.colors.electricBlue} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>Your brief and contact details stay <strong>strictly private</strong> and are never exposed publicly.</span>
                </li>
              </ul>

              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  background: tokens.colors.surface,
                  fontSize: '0.88rem',
                  color: tokens.colors.textMuted,
                }}
              >
                <strong style={{ display: 'block', color: tokens.colors.navy, marginBottom: 4 }}>
                  Need urgent assistance?
                </strong>
                Call {settings.primaryPhone} / {settings.secondaryPhone} or email{' '}
                <a
                  href={`mailto:${settings.email}`}
                  style={{ color: tokens.colors.electricBlue }}
                >
                  {settings.email}
                </a>
                .
              </div>
            </CardSurface>
          </QuoteGrid>
        </Container>
      </Section>
    </>
  );
}
