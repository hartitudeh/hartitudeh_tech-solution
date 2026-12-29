'use client';

import React from 'react';
import styled from 'styled-components';
import { tokens } from '@/styles/tokens';

const Emphasized = styled.strong<{ $onDark?: boolean }>`
  font-weight: 600;
  color: ${({ $onDark }) => ($onDark ? tokens.colors.white : tokens.colors.navy)};
`;

/**
 * Renders inline **emphasized key phrases** safely as high-contrast semibold text
 * matching the HARTITUDEH TECH SOLUTIONS editorial reading style.
 */
export function RichText({
  text,
  onDark = false,
}: {
  text: string;
  onDark?: boolean;
}) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <Emphasized key={idx} $onDark={onDark}>
              {part.slice(2, -2)}
            </Emphasized>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

/** Strips ** markers for plain-text SEO metadata, JSON-LD, and alt attributes */
export function stripEmphasis(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1');
}
