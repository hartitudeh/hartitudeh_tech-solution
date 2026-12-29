'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import { FiArrowLeft, FiArrowRight, FiCalendar, FiClock, FiShare2, FiUser } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Article, SiteSettings } from '@/types';
import {
  CardSurface,
  Container,
  PageHeroBand,
  PageHeroTitle,
  Section,
} from '@/components/ui/Primitives';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const ArticleContainer = styled.article`
  max-width: 820px;
  margin: 0 auto;
`;

const MetaBar = styled.div`
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
  color: ${tokens.colors.textOnDarkMuted};
  font-size: 0.9rem;

  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`;

const Prose = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  font-size: 1.06rem;
  line-height: 1.85;
  color: ${tokens.colors.textMuted};
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export function ArticleDetailClient({
  article,
  related,
  settings,
}: {
  article: Article;
  related: Article[];
  settings: SiteSettings;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard restriction
    }
  }

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Insights', href: '/insights' },
              { label: article.category },
            ]}
          />
          <Chip
            label={article.category}
            sx={{
              backgroundColor: 'rgba(20, 184, 166, 0.2)',
              color: tokens.colors.teal,
            }}
          />
          <PageHeroTitle>{article.title}</PageHeroTitle>
          <MetaBar>
            <span>
              <FiUser size={15} /> {article.author}
            </span>
            <span>
              <FiCalendar size={15} />{' '}
              {new Date(article.publishedAt).toLocaleDateString('en-NG', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span>
              <FiClock size={15} /> {article.readTime}
            </span>
          </MetaBar>
        </Container>
      </PageHeroBand>

      <Section $tone="white">
        <Container>
          <ArticleContainer>
            <div
              style={{
                position: 'relative',
                aspectRatio: '16 / 9',
                borderRadius: tokens.radii.xl,
                overflow: 'hidden',
                border: `1px solid ${tokens.colors.border}`,
                marginBottom: 36,
              }}
            >
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 820px"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <Prose>
              {article.body.map((paragraph, i) => (
                <p key={i}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </Prose>

            <div
              style={{
                marginTop: 40,
                paddingTop: 22,
                borderTop: `1px solid ${tokens.colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
              }}
            >
              <Link
                href="/insights"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontWeight: 600,
                  color: tokens.colors.navy,
                }}
              >
                <FiArrowLeft size={16} /> Back to All Insights
              </Link>
              <button
                type="button"
                onClick={handleCopyLink}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '9px 16px',
                  borderRadius: 8,
                  border: `1px solid ${tokens.colors.borderStrong}`,
                  background: tokens.colors.white,
                  color: tokens.colors.navy,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <FiShare2 size={15} /> {copied ? 'Link Copied!' : 'Share Article'}
              </button>
            </div>
          </ArticleContainer>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section $tone="surface" $compact>
          <Container>
            <h2 style={{ fontSize: '1.5rem', color: tokens.colors.navy, marginBottom: 22 }}>
              Related Articles
            </h2>
            <RelatedGrid>
              {related.map((item) => (
                <CardSurface key={item.id} $interactive style={{ padding: 24 }}>
                  <Chip
                    label={item.category}
                    size="small"
                    sx={{
                      backgroundColor: tokens.colors.electricBlueSoft,
                      color: tokens.colors.electricBlue,
                      mb: 1.5,
                    }}
                  />
                  <h3 style={{ fontSize: '1.15rem', color: tokens.colors.navy }}>
                    {item.title}
                  </h3>
                  <p style={{ marginTop: 8, fontSize: '0.92rem', color: tokens.colors.textMuted }}>
                    <RichText text={item.excerpt} />
                  </p>
                  <Link
                    href={`/insights/${item.slug}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 14,
                      color: tokens.colors.electricBlue,
                      fontWeight: 600,
                    }}
                  >
                    Read Article <FiArrowRight size={15} />
                  </Link>
                </CardSurface>
              ))}
            </RelatedGrid>
          </Container>
        </Section>
      )}

      <CTASection whatsappNumber={settings.whatsappNumber} />
    </>
  );
}
