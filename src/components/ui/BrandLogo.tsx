'use client';

import React from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import { tokens } from '@/styles/tokens';

const LogoWrap = styled.span<{ $variant: 'light' | 'dark'; $size: 'sm' | 'md' | 'lg' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  flex-shrink: 0;
  padding: ${({ $variant }) => ($variant === 'light' ? '4px 10px' : '0')};
  border-radius: ${({ $variant }) => ($variant === 'light' ? '10px' : '0')};
  background-color: ${({ $variant }) =>
    $variant === 'light' ? tokens.colors.white : 'transparent'};
  box-shadow: ${({ $variant }) =>
    $variant === 'light' ? tokens.shadows.xs : 'none'};

  img {
    height: ${({ $size }) =>
      $size === 'lg' ? '82px' : $size === 'sm' ? '44px' : '58px'};
    width: auto;
    object-fit: contain;
    display: block;
  }
`;

export function BrandLogo({
  variant = 'dark',
  size = 'md',
}: {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  compact?: boolean;
}) {
  return (
    <LogoWrap $variant={variant} $size={size}>
      <Image
        src="/assets/logo.png"
        alt="HARTITUDEH TECH SOLUTIONS Logo"
        width={180}
        height={180}
        priority
      />
    </LogoWrap>
  );
}
