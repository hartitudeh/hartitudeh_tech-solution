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
import { FiArrowRight, FiCheckCircle, FiMessageCircle } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Course, SiteSettings } from '@/types';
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.35fr 0.85fr;
  gap: 32px;
  align-items: start;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
  }
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

export function CourseRegisterForm({
  courses,
  preselectedCourse,
  settings,
}: {
  courses: Course[];
  preselectedCourse: string;
  settings: SiteSettings;
}) {
  const router = useRouter();
  const initialCourse =
    courses.find((c) => c.slug === preselectedCourse || c.id === preselectedCourse)?.slug ||
    courses[0]?.slug ||
    '';

  const [courseId, setCourseId] = useState(initialCourse);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredMode, setPreferredMode] = useState('Hybrid (Ajah & Online)');
  const [experienceLevel, setExperienceLevel] = useState('Complete Beginner');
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
      const res = await fetch('/api/course-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId,
          name,
          email,
          phone,
          preferredMode,
          experienceLevel,
          message,
          consent,
          source: '/academy/register',
          websiteHoneypot,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || 'Please check the form fields.');
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setSubmitting(false);
        return;
      }
      router.push(`/thank-you?type=academy&ref=${encodeURIComponent(json.data.id)}`);
    } catch {
      setError('Network error while submitting. Please try again.');
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Tech Academy', href: '/academy' },
              { label: 'Register Interest' },
            ]}
          />
          <Eyebrow $onDark>Course Registration</Eyebrow>
          <PageHeroTitle>Register Your Course Interest</PageHeroTitle>
          <PageHeroSubtitle>
            Complete this short form and our <strong>Tech Academy team</strong> will
            contact you with confirmed <strong>cohort dates</strong>,{' '}
            <strong>schedule options</strong>, and{' '}
            <strong>approved tuition details</strong>.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <Grid>
            <CardSurface style={{ padding: 32 }}>
              <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {error && <Alert severity="error">{error}</Alert>}

                {/* Hidden spam honeypot */}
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
                  label="Select Course"
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  error={Boolean(fieldErrors.courseId)}
                  helperText={fieldErrors.courseId}
                >
                  {courses.map((c) => (
                    <MenuItem key={c.id} value={c.slug}>
                      {c.title} ({c.level})
                    </MenuItem>
                  ))}
                </TextField>

                <FormRow>
                  <TextField
                    required
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={Boolean(fieldErrors.name)}
                    helperText={fieldErrors.name}
                  />
                  <TextField
                    required
                    type="email"
                    label="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={Boolean(fieldErrors.email)}
                    helperText={fieldErrors.email}
                  />
                </FormRow>

                <FormRow>
                  <TextField
                    required
                    label="Phone / WhatsApp Number"
                    placeholder="e.g. 0803 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    error={Boolean(fieldErrors.phone)}
                    helperText={fieldErrors.phone}
                  />
                  <TextField
                    select
                    label="Preferred Learning Mode"
                    value={preferredMode}
                    onChange={(e) => setPreferredMode(e.target.value)}
                  >
                    <MenuItem value="In-Person (Ajah, Lagos)">In-Person (Ajah, Lagos)</MenuItem>
                    <MenuItem value="Live Online">Live Online</MenuItem>
                    <MenuItem value="Hybrid (Ajah & Online)">Hybrid (Ajah &amp; Online)</MenuItem>
                  </TextField>
                </FormRow>

                <TextField
                  select
                  label="Current Experience Level"
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                >
                  <MenuItem value="Complete Beginner">Complete Beginner</MenuItem>
                  <MenuItem value="Some Self-Taught Exposure">Some Self-Taught Exposure</MenuItem>
                  <MenuItem value="Intermediate / Upskilling">Intermediate / Upskilling</MenuItem>
                </TextField>

                <TextField
                  multiline
                  rows={4}
                  label="Learning Goals or Questions (Optional)"
                  placeholder="Tell us what you hope to build or if you prefer weekday/weekend sessions."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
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
                        I agree to HARTITUDEH TECH SOLUTIONS contacting me about this
                        course enquiry in accordance with the{' '}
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
                  {submitting ? 'Submitting Registration...' : 'Submit Course Interest'}
                </Button>
              </form>
            </CardSurface>

            <CardSurface style={{ padding: 28 }}>
              <h2 style={{ fontSize: '1.22rem', color: tokens.colors.navy }}>
                What Happens Next?
              </h2>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '16px 0 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '0.92rem',
                  color: tokens.colors.textMuted,
                }}
              >
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiCheckCircle size={17} color={tokens.colors.teal} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>Your <strong>registration interest</strong> is securely logged for our Academy coordinator.</span>
                </li>
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiCheckCircle size={17} color={tokens.colors.teal} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>We follow up with <strong>next intake dates</strong> and the official <strong>fee schedule</strong>.</span>
                </li>
                <li style={{ display: 'flex', gap: 9 }}>
                  <FiCheckCircle size={17} color={tokens.colors.teal} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span><strong>No online payment</strong> is required at this stage.</span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello HARTITUDEH Tech Academy, I have a quick question about course registration.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  fontWeight: 600,
                  color: tokens.colors.electricBlue,
                }}
              >
                <FiMessageCircle size={17} /> Prefer WhatsApp? Message Academy Team
              </a>
            </CardSurface>
          </Grid>
        </Container>
      </Section>
    </>
  );
}
