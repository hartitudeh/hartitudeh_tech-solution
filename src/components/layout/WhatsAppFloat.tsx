'use client';

import React from 'react';
import styled from 'styled-components';
import Tooltip from '@mui/material/Tooltip';
import { FaWhatsapp } from 'react-icons/fa';
import { tokens } from '@/styles/tokens';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const FloatButton = styled.a`
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 900;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: ${tokens.radii.pill};
  background-color: #15803d;
  color: ${tokens.colors.white};
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: 0 10px 26px rgba(11, 22, 48, 0.22);
  border: 1.5px solid rgba(255, 255, 255, 0.24);
  transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease;

  &:hover {
    background-color: #166534;
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(11, 22, 48, 0.28);
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    right: 16px;
    bottom: 16px;
    padding: 13px;

    span {
      display: none;
    }
  }
`;

export function WhatsAppFloat({
  phoneNumber,
}: {
  phoneNumber: string;
}) {
  return (
    <Tooltip title="Chat with HARTITUDEH TECH SOLUTIONS on WhatsApp" placement="left">
      <FloatButton
        href={buildWhatsAppUrl(
          phoneNumber,
          'Hello HARTITUDEH TECH SOLUTIONS, I would like to discuss a project or course.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with HARTITUDEH TECH SOLUTIONS on WhatsApp"
      >
        <FaWhatsapp size={22} aria-hidden="true" />
        <span>WhatsApp Us</span>
      </FloatButton>
    </Tooltip>
  );
}
