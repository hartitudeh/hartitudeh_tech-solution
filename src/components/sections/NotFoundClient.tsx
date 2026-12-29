'use client';

import React from 'react';
import styled from 'styled-components';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import {
  Container,
  Eyebrow,
  PrimaryButtonLink,
  SecondaryButtonLink,
} from '@/components/ui/Primitives';

const Wrap = styled.section`
  padding: 110px 0;
  text-align: center;
  background: ${tokens.colors.surface};
`;

const Box = styled.div`
  max-width: 580px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const Heading = styled.h1`
  font-size: clamp(2rem, 4vw, 3rem);
  color: ${tokens.colors.navy};
`;

const Copy = styled.p`
  color: ${tokens.colors.textMuted};
  font-size: 1.02rem;
`;

const Actions = styled.div`
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`;

export function NotFoundClient() {
  return (
    <Wrap>
      <Container>
        <Box>
          <Eyebrow>404 — Page Not Found</Eyebrow>
          <Heading>We couldn’t find that page.</Heading>
          <Copy>
            The page you requested may have moved or no longer exists. Explore our
            services or head back to the homepage.
          </Copy>
          <Actions>
            <PrimaryButtonLink href="/">
              <FiHome size={17} /> Return Home
            </PrimaryButtonLink>
            <SecondaryButtonLink href="/services">
              <FiArrowLeft size={17} /> Explore Services
            </SecondaryButtonLink>
          </Actions>
        </Box>
      </Container>
    </Wrap>
  );
}
