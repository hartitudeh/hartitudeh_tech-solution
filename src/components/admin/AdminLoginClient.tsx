'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { FiArrowLeft, FiLock } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import { BrandLogo } from '@/components/ui/BrandLogo';

const PageWrap = styled.div`
  min-height: 100vh;
  background-color: ${tokens.colors.navyDeep};
  background-image: radial-gradient(
      circle at 80% 20%,
      rgba(198, 137, 16, 0.22),
      transparent 48%
    ),
    radial-gradient(circle at 15% 85%, rgba(55, 10, 118, 0.5), transparent 46%),
    linear-gradient(135deg, #020617 0%, #19013b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const LoginCard = styled.div`
  width: 100%;
  max-width: 440px;
  background: ${tokens.colors.white};
  border-radius: ${tokens.radii.xl};
  padding: 36px 32px;
  box-shadow: ${tokens.shadows.lg};
`;

export function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || 'Invalid login credentials.');
        setLoading(false);
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Unable to sign in right now.');
      setLoading(false);
    }
  }

  return (
    <PageWrap>
      <LoginCard>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <BrandLogo variant="dark" size="lg" />
        </div>

        <h1
          style={{
            fontSize: '1.45rem',
            color: tokens.colors.navy,
            textAlign: 'center',
            marginBottom: 6,
          }}
        >
          Admin Dashboard &amp; CMS
        </h1>
        <p
          style={{
            fontSize: '0.9rem',
            color: tokens.colors.textMuted,
            textAlign: 'center',
            marginBottom: 24,
          }}
        >
          Authorised HARTITUDEH TECH SOLUTIONS staff only.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <TextField
            required
            type="email"
            label="Staff Email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            required
            type="password"
            label="Password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            startIcon={<FiLock size={16} />}
            sx={{ py: 1.4, mt: 0.5 }}
          >
            {loading ? 'Signing In...' : 'Sign In Securely'}
          </Button>
        </form>

        <div
          style={{
            marginTop: 22,
            padding: 14,
            borderRadius: 10,
            background: tokens.colors.surface,
            fontSize: '0.8rem',
            color: tokens.colors.textMuted,
            lineHeight: 1.6,
          }}
        >
          <strong>Role-Based Access:</strong> Server-side permissions enforce{' '}
          <code>OWNER</code>, <code>ADMIN</code>, and <code>EDITOR</code> scopes.
          Rotate default seeded credentials in <code>.env</code> prior to production
          launch.
        </div>

        <div style={{ marginTop: 18, textAlign: 'center' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.88rem',
              fontWeight: 600,
              color: tokens.colors.electricBlue,
            }}
          >
            <FiArrowLeft size={15} /> Return to Public Website
          </Link>
        </div>
      </LoginCard>
    </PageWrap>
  );
}
