'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { FiChevronRight } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';

const Nav = styled.nav<{ $onDark?: boolean }>`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 0.86rem;
  color: ${({ $onDark }) =>
    $onDark ? tokens.colors.textOnDarkMuted : tokens.colors.textMuted};
  margin-bottom: 18px;

  a {
    color: ${({ $onDark }) =>
      $onDark ? 'rgba(255,255,255,0.78)' : tokens.colors.textMuted};
    transition: color 150ms ease;

    &:hover {
      color: ${({ $onDark }) =>
        $onDark ? tokens.colors.white : tokens.colors.electricBlue};
    }
  }

  span[aria-current='page'] {
    color: ${({ $onDark }) => ($onDark ? tokens.colors.white : tokens.colors.navy)};
    font-weight: 600;
  }
`;

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  onDark = true,
}: {
  items: BreadcrumbItem[];
  onDark?: boolean;
}) {
  return (
    <Nav aria-label="Breadcrumb" $onDark={onDark}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <FiChevronRight size={14} aria-hidden="true" />}
            {isLast || !item.href ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </React.Fragment>
        );
      })}
    </Nav>
  );
}
