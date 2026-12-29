'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { FiArrowRight, FiCalendar, FiClock, FiSearch } from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type { Article, SiteSettings } from '@/types';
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
import { CTASection } from '@/components/ui/CTASection';
import { RichText } from '@/components/ui/RichText';

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 32px;
`;

const CatRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const CatBtn = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: ${tokens.radii.pill};
  border: 1.5px solid
    ${({ $active }) => ($active ? tokens.colors.electricBlue : tokens.colors.borderStrong)};
  background: ${({ $active }) =>
    $active ? tokens.colors.electricBlue : tokens.colors.white};
  color: ${({ $active }) => ($active ? tokens.colors.white : tokens.colors.navy)};
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

export function InsightsListClient({
  articles,
  settings,
}: {
  articles: Article[];
  settings: SiteSettings;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const catMatch = category === 'All' || a.category === category;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [articles, category, query]);

  return (
    <>
      <PageHeroBand>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Insights' }]} />
          <Eyebrow $onDark>Insights &amp; Articles</Eyebrow>
          <PageHeroTitle>Practical Ideas on Technology, Branding &amp; Growth</PageHeroTitle>
          <PageHeroSubtitle>
            Clear, actionable guides written for{' '}
            <strong>founders, SMEs, organisations, and learners</strong> navigating{' '}
            <strong>web development</strong>, <strong>visual brand identity</strong>,{' '}
            <strong>media production</strong>, and <strong>practical digital skills</strong>.
          </PageHeroSubtitle>
        </Container>
      </PageHeroBand>

      <Section $tone="surface">
        <Container>
          <Controls>
            <CatRow role="tablist" aria-label="Filter articles by category">
              {categories.map((cat) => (
                <CatBtn
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  $active={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </CatBtn>
              ))}
            </CatRow>

            <div style={{ width: '100%', maxWidth: 320 }}>
              <TextField
                size="small"
                placeholder="Search articles..."
                aria-label="Search articles"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <FiSearch size={17} color={tokens.colors.textMuted} />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </div>
          </Controls>

          {filtered.length === 0 ? (
            <CardSurface style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ color: tokens.colors.textMuted }}>
                No articles matched your search. Try another keyword or reset filters.
              </p>
            </CardSurface>
          ) : (
            <Grid>
              {filtered.map((article, idx) => (
                <CardSurface
                  key={article.id}
                  $interactive
                  style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                  data-aos="fade-up"
                  data-aos-delay={Math.min(idx * 60, 180)}
                >
                  <div style={{ position: 'relative', aspectRatio: '16 / 9' }}>
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap', fontSize: '0.82rem', color: tokens.colors.textMuted }}>
                      <Chip
                        label={article.category}
                        size="small"
                        sx={{
                          backgroundColor: tokens.colors.electricBlueSoft,
                          color: tokens.colors.electricBlue,
                        }}
                      />
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <FiCalendar size={14} />{' '}
                        {new Date(article.publishedAt).toLocaleDateString('en-NG', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <FiClock size={14} /> {article.readTime}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.28rem', color: tokens.colors.navy }}>
                      {article.title}
                    </h2>
                    <p style={{ color: tokens.colors.textMuted, lineHeight: 1.68, flex: 1 }}>
                      <RichText text={article.excerpt} />
                    </p>
                    <Link
                      href={`/insights/${article.slug}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 600,
                        color: tokens.colors.electricBlue,
                        marginTop: 6,
                      }}
                    >
                      Read Full Article <FiArrowRight size={15} />
                    </Link>
                  </div>
                </CardSurface>
              ))}
            </Grid>
          )}
        </Container>
      </Section>

      <CTASection whatsappNumber={settings.whatsappNumber} />
    </>
  );
}
