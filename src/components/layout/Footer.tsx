'use client';

import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { tokens } from '@/styles/tokens';
import type { Service, SiteSettings } from '@/types';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Primitives';
import { RichText } from '@/components/ui/RichText';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const FooterRoot = styled.footer`
  background-color: ${tokens.colors.white};
  color: ${tokens.colors.textMuted};
  border-top: 1px solid ${tokens.colors.border};
  padding: 72px 0 32px;
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.15fr 1.35fr;
  gap: 44px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const BrandColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
`;

const Tagline = styled.p`
  font-size: 0.9rem;
  font-weight: 700;
  color: ${tokens.colors.gold};
  letter-spacing: 0.02em;
`;

const Summary = styled.p`
  font-size: 0.92rem;
  line-height: 1.7;
  color: ${tokens.colors.textMuted};
`;

const ColHeading = styled.h4`
  font-family: ${tokens.fonts.display};
  font-size: 1.05rem;
  font-weight: 700;
  color: ${tokens.colors.navy};
  margin-bottom: 18px;
`;

const LinkList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;

  a {
    font-size: 0.92rem;
    color: ${tokens.colors.textMuted};
    transition: color 160ms ease;

    &:hover {
      color: ${tokens.colors.royalPurple};
    }
  }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.9rem;
  line-height: 1.55;
  color: ${tokens.colors.textMuted};

  svg {
    color: ${tokens.colors.gold};
    margin-top: 3px;
    flex-shrink: 0;
  }

  a:hover {
    color: ${tokens.colors.royalPurple};
  }
`;

const WhatsAppBadge = styled.a`
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 10px 16px;
  border-radius: ${tokens.radii.sm};
  background: ${tokens.colors.goldSoft};
  border: 1px solid ${tokens.colors.goldBorder};
  color: ${tokens.colors.navy};
  font-size: 0.88rem;
  font-weight: 600;
  width: fit-content;
  transition: background-color 160ms ease, border-color 160ms ease;

  &:hover {
    background: rgba(198, 137, 16, 0.18);
    border-color: ${tokens.colors.gold};
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;

  a {
    width: 38px;
    height: 38px;
    border-radius: 9px;
    background: ${tokens.colors.surfaceAlt};
    color: ${tokens.colors.navy};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: background-color 160ms ease, color 160ms ease;

    &:hover {
      background: ${tokens.colors.royalPurple};
      color: ${tokens.colors.white};
    }
  }
`;

const BottomBar = styled.div`
  margin-top: 52px;
  padding-top: 24px;
  border-top: 1px solid ${tokens.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 0.85rem;
  color: ${tokens.colors.textMuted};
`;

const LegalLinks = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  a {
    color: ${tokens.colors.textMuted};
    display: inline-flex;
    align-items: center;
    gap: 5px;

    &:hover {
      color: ${tokens.colors.royalPurple};
    }
  }
`;

export function Footer({
  services,
  settings,
}: {
  services: Service[];
  settings: SiteSettings;
}) {
  const currentYear = new Date().getFullYear();

  const approvedSocials = [
    { key: 'instagram', url: settings.socials.instagram, label: 'Instagram', icon: <FaInstagram size={15} /> },
    { key: 'linkedin', url: settings.socials.linkedin, label: 'LinkedIn', icon: <FaLinkedinIn size={15} /> },
    { key: 'facebook', url: settings.socials.facebook, label: 'Facebook', icon: <FaFacebookF size={15} /> },
    { key: 'x', url: settings.socials.x, label: 'X', icon: <FaXTwitter size={15} /> },
    { key: 'youtube', url: settings.socials.youtube, label: 'YouTube', icon: <FaYoutube size={15} /> },
  ].filter((item) => item.url && item.url.trim().length > 0);

  return (
    <FooterRoot>
      <Container>
        <TopGrid>
          <BrandColumn>
            <BrandLogo variant="dark" size="lg" />
            <Tagline>{settings.tagline}</Tagline>
            <Summary>
              <RichText text={settings.footerSummary} />
            </Summary>
            {approvedSocials.length > 0 && (
              <SocialRow aria-label="Official social media links">
                {approvedSocials.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </SocialRow>
            )}
          </BrandColumn>

          <div>
            <ColHeading>Our Services</ColHeading>
            <LinkList>
              {services.slice(0, 8).map((svc) => (
                <li key={svc.id}>
                  <Link href={`/services/${svc.slug}`}>{svc.title}</Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  style={{ color: tokens.colors.gold, fontWeight: 700 }}
                >
                  View All {services.length} Services →
                </Link>
              </li>
            </LinkList>
          </div>

          <div>
            <ColHeading>Company</ColHeading>
            <LinkList>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/team">Our Team</Link>
              </li>
              <li>
                <Link href="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link href="/insights">Insights &amp; Articles</Link>
              </li>
              <li>
                <Link href="/request-a-quote">Request a Quote</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </LinkList>
          </div>

          <div>
            <ColHeading>Contact Us</ColHeading>
            <ContactList>
              <ContactItem>
                <FiMail size={16} aria-hidden="true" />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </ContactItem>
              <ContactItem>
                <FiPhone size={16} aria-hidden="true" />
                <span>
                  <a href={`tel:${settings.primaryPhone}`}>{settings.primaryPhone}</a>
                  {settings.secondaryPhone && (
                    <>
                      {', '}
                      <a href={`tel:${settings.secondaryPhone}`}>
                        {settings.secondaryPhone}
                      </a>
                    </>
                  )}
                </span>
              </ContactItem>
              <ContactItem>
                <FiMapPin size={17} aria-hidden="true" />
                <a
                  href={settings.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {settings.address}
                </a>
              </ContactItem>

              <WhatsAppBadge
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello HARTITUDEH TECH SOLUTIONS, I visited your website and would like to make an enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={18} color="#16A34A" aria-hidden="true" />
                Chat on WhatsApp
              </WhatsAppBadge>
            </ContactList>
          </div>
        </TopGrid>

        <BottomBar>
          <span>
            &copy; {currentYear} {settings.companyName}. All rights reserved.
          </span>
          <LegalLinks>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/admin/login">
              <FiShield size={13} aria-hidden="true" /> Staff CMS
            </Link>
          </LegalLinks>
        </BottomBar>
      </Container>
    </FooterRoot>
  );
}
