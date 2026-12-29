'use client';

import React from 'react';
import styled from 'styled-components';
import { FiRefreshCw, FiHome } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import { Container, Eyebrow, PrimaryButtonLink } from '@/components/ui/Primitives';

const Wrap = styled.div`
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 80px 0;
  background: ${tokens.colors.surface};
  text-align: center;
`;

const Box = styled.div`
  max-width: 560px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const RetryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: ${tokens.radii.sm};
  border: 1.5px solid ${tokens.colors.navy};
  background: ${tokens.colors.white};
  color: ${tokens.colors.navy};
  font-weight: 600;
  cursor: pointer;
`;

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Wrap>
      <Container>
        <Box>
          <Eyebrow>Temporary Error</Eyebrow>
          <h1 style={{ fontSize: '2rem', color: tokens.colors.navy }}>
            Something went wrong while loading this page.
          </h1>
          <p style={{ color: tokens.colors.textMuted }}>
            Please try refreshing the view or return to the homepage.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <RetryBtn type="button" onClick={() => reset()}>
              <FiRefreshCw size={16} /> Try Again
            </RetryBtn>
            <PrimaryButtonLink href="/">
              <FiHome size={16} /> Return Home
            </PrimaryButtonLink>
          </div>
        </Box>
      </Container>
    </Wrap>
  );
}
