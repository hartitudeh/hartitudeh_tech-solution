'use client';

import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import { FiChevronDown } from 'react-icons/fi';
import type { FAQItem } from '@/types';
import { tokens } from '@/styles/tokens';
import { RichText } from './RichText';

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [expanded, setExpanded] = useState<number | false>(false);

  if (!items.length) return null;

  return (
    <div>
      {items.map((faq, index) => {
        const isExpanded = expanded === index;
        return (
          <Accordion
            key={`${faq.question}-${index}`}
            expanded={isExpanded}
            onChange={(_e, next) => setExpanded(next ? index : false)}
            disableGutters
            sx={{
              borderRadius: '14px !important',
              border: `1px solid ${
                isExpanded ? tokens.colors.goldBorder : tokens.colors.border
              }`,
              backgroundColor: tokens.colors.white,
              mb: 1.75,
              boxShadow: 'none',
              transition: 'border-color 180ms ease',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<FiChevronDown size={20} color={tokens.colors.navy} />}
              aria-controls={`faq-panel-${index}-content`}
              id={`faq-panel-${index}-header`}
              sx={{ px: 3, py: 1 }}
            >
              <span
                style={{
                  fontFamily: tokens.fonts.heading,
                  fontWeight: 700,
                  fontSize: '1.02rem',
                  color: tokens.colors.navy,
                }}
              >
                {faq.question}
              </span>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, pb: 2.5, pt: 0 }}>
              <p
                style={{
                  color: tokens.colors.textMuted,
                  lineHeight: 1.74,
                  fontSize: '0.96rem',
                }}
              >
                <RichText text={faq.answer} />
              </p>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </div>
  );
}
