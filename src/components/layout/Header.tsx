'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styled from 'styled-components';
import Drawer from '@mui/material/Drawer';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import {
  FiArrowRight,
  FiChevronDown,
  FiMenu,
  FiPhone,
  FiX,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { tokens } from '@/styles/tokens';
import type { Service, SiteSettings } from '@/types';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container, PrimaryButtonLink, ServiceIcon } from '@/components/ui/Primitives';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const HeaderBar = styled.header<{ $scrolled: boolean }>`
  position: sticky;
  top: 0;
  z-index: 1000;
  height: ${tokens.layout.headerHeight};
  background-color: ${({ $scrolled }) =>
    $scrolled ? 'rgba(255, 255, 255, 0.94)' : 'rgba(255, 255, 255, 0.88)'};
  backdrop-filter: blur(14px);
  border-bottom: 1px solid ${tokens.colors.border};
  box-shadow: ${({ $scrolled }) => ($scrolled ? tokens.shadows.xs : 'none')};
  transition: box-shadow 200ms ease, background-color 200ms ease;
`;

const HeaderInner = styled(Container)`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    display: none;
  }
`;

const NavLink = styled(Link)<{ $active?: boolean }>`
  padding: 9px 13px;
  border-radius: ${tokens.radii.sm};
  font-size: 0.92rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  color: ${({ $active }) =>
    $active ? tokens.colors.electricBlue : tokens.colors.textPrimary};
  background-color: ${({ $active }) =>
    $active ? tokens.colors.electricBlueSoft : 'transparent'};
  transition: color 160ms ease, background-color 160ms ease;

  &:hover {
    color: ${tokens.colors.electricBlue};
    background-color: ${tokens.colors.surface};
  }
`;

const DropdownContainer = styled.div`
  position: relative;
`;

const DropdownTrigger = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 13px;
  border-radius: ${tokens.radii.sm};
  border: none;
  cursor: pointer;
  font-size: 0.92rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  color: ${({ $active }) =>
    $active ? tokens.colors.electricBlue : tokens.colors.textPrimary};
  background-color: ${({ $active }) =>
    $active ? tokens.colors.electricBlueSoft : 'transparent'};
  transition: color 160ms ease, background-color 160ms ease;

  &:hover {
    color: ${tokens.colors.electricBlue};
    background-color: ${tokens.colors.surface};
  }
`;

const DropdownPanel = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  left: -260px;
  width: 820px;
  max-width: calc(100vw - 48px);
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.lg};
  box-shadow: ${tokens.shadows.lg};
  padding: 18px;
  z-index: 1200;
`;

const DropdownGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
`;

const DropdownItem = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 10px;
  border-radius: ${tokens.radii.sm};
  transition: background-color 160ms ease;

  &:hover {
    background-color: ${tokens.colors.surface};
  }
`;

const DropdownIconBox = styled.span`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${tokens.colors.goldSoft};
  color: ${tokens.colors.gold};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const DropdownItemText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 1px;

  strong {
    font-size: 0.84rem;
    font-weight: 700;
    color: ${tokens.colors.navy};
    line-height: 1.25;
  }

  small {
    font-size: 0.72rem;
    color: ${tokens.colors.textMuted};
    line-height: 1.3;
  }
`;

const DropdownFooter = styled.div`
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid ${tokens.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.85rem;

  a {
    color: ${tokens.colors.electricBlue};
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
`;

const HeaderCtaLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 10px;
  background-color: ${tokens.colors.royalPurple};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: 0.9rem;
  box-shadow: ${tokens.shadows.sm};
  transition: background-color 180ms ease, transform 180ms ease;

  &:hover {
    background-color: ${tokens.colors.royalPurpleHover};
    transform: translateY(-1px);
  }
`;

const DesktopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    display: none;
  }
`;

const MobileMenuTrigger = styled.div`
  display: none;

  @media (max-width: ${tokens.breakpoints.lg}) {
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const DrawerContent = styled.div`
  width: 320px;
  max-width: 88vw;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const DrawerTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  border-bottom: 1px solid ${tokens.colors.border};
  flex-shrink: 0;
`;

const MobileNavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 16px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding-right: 4px;

  & > * {
    flex-shrink: 0;
  }
`;

const MobileSubList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 4px 0 10px 14px;
  padding-left: 10px;
  border-left: 2px solid ${tokens.colors.goldBorder};
`;

const MobileLink = styled(Link)<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 14px;
  border-radius: ${tokens.radii.sm};
  flex-shrink: 0;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  font-size: 1rem;
  color: ${({ $active }) =>
    $active ? tokens.colors.electricBlue : tokens.colors.navy};
  background-color: ${({ $active }) =>
    $active ? tokens.colors.electricBlueSoft : 'transparent'};
`;

const MobileSubLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  font-size: 0.9rem;
  line-height: 1.35;
  color: ${tokens.colors.textMuted};
  border-radius: ${tokens.radii.sm};

  svg {
    flex-shrink: 0;
    color: ${tokens.colors.gold};
  }

  &:hover {
    color: ${tokens.colors.electricBlue};
    background-color: ${tokens.colors.surface};
  }
`;

const MobileAccordionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 13px 14px;
  border: none;
  background: transparent;
  cursor: pointer;
  flex-shrink: 0;
  font-weight: 600;
  font-size: 1rem;
  color: ${tokens.colors.navy};
  border-radius: ${tokens.radii.sm};
`;

const DrawerFooter = styled.div`
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid ${tokens.colors.border};
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
`;

const QuickContactRow = styled.div`
  display: flex;
  gap: 8px;

  a {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px;
    border-radius: ${tokens.radii.sm};
    border: 1px solid ${tokens.colors.borderStrong};
    font-size: 0.85rem;
    font-weight: 600;
    color: ${tokens.colors.navy};
  }
`;

export function Header({
  services,
  settings,
}: {
  services: Service[];
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isServicesActive = pathname.startsWith('/services');

  return (
    <HeaderBar $scrolled={scrolled}>
      <HeaderInner>
        <Link href="/" aria-label="HARTITUDEH TECH SOLUTIONS Home">
          <BrandLogo variant="dark" />
        </Link>

        <DesktopNav aria-label="Primary Navigation">
          <NavLink href="/" $active={pathname === '/'}>
            Home
          </NavLink>
          <NavLink href="/about" $active={pathname === '/about'}>
            About
          </NavLink>
          <NavLink href="/team" $active={pathname === '/team'}>
            Team
          </NavLink>

          <DropdownContainer
            ref={dropdownRef}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <DropdownTrigger
              type="button"
              $active={isServicesActive}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              onClick={() => setDropdownOpen((v) => !v)}
            >
              Services
              <FiChevronDown
                size={16}
                style={{
                  transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 160ms ease',
                }}
                aria-hidden="true"
              />
            </DropdownTrigger>

            {dropdownOpen && (
              <DropdownPanel role="menu" aria-label="Services Menu">
                <DropdownGrid>
                  {services.map((svc) => (
                    <DropdownItem
                      key={svc.id}
                      href={`/services/${svc.slug}`}
                      role="menuitem"
                    >
                      <DropdownIconBox>
                        <ServiceIcon iconKey={svc.iconKey} size={16} />
                      </DropdownIconBox>
                      <DropdownItemText>
                        <strong>{svc.shortTitle}</strong>
                        <small>{svc.capabilities.length} solutions</small>
                      </DropdownItemText>
                    </DropdownItem>
                  ))}
                </DropdownGrid>
                <DropdownFooter>
                  <span>Explore all {services.length} technology &amp; creative divisions</span>
                  <Link href="/services">
                    View Full Service Directory <FiArrowRight size={15} />
                  </Link>
                </DropdownFooter>
              </DropdownPanel>
            )}
          </DropdownContainer>

          <NavLink href="/portfolio" $active={pathname.startsWith('/portfolio')}>
            Portfolio
          </NavLink>
          <NavLink href="/academy" $active={pathname.startsWith('/academy')}>
            Tech Academy
          </NavLink>
          <NavLink href="/insights" $active={pathname.startsWith('/insights')}>
            Insights
          </NavLink>
          <NavLink href="/contact" $active={pathname === '/contact'}>
            Contact
          </NavLink>
        </DesktopNav>

        <DesktopActions>
          <HeaderCtaLink href="/request-a-quote">
            Request a Quote <FiArrowRight size={16} aria-hidden="true" />
          </HeaderCtaLink>
        </DesktopActions>

        <MobileMenuTrigger>
          <IconButton
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
            sx={{ color: tokens.colors.navy }}
          >
            <FiMenu size={24} />
          </IconButton>
        </MobileMenuTrigger>
      </HeaderInner>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        aria-label="Mobile Navigation"
      >
        <DrawerContent>
          <DrawerTop>
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <BrandLogo variant="dark" />
            </Link>
            <IconButton
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              sx={{ color: tokens.colors.navy }}
            >
              <FiX size={22} />
            </IconButton>
          </DrawerTop>

          <MobileNavList aria-label="Mobile Navigation Links">
            <MobileLink href="/" $active={pathname === '/'}>
              Home
            </MobileLink>
            <MobileLink href="/about" $active={pathname === '/about'}>
              About
            </MobileLink>
            <MobileLink href="/team" $active={pathname === '/team'}>
              Team
            </MobileLink>

            <MobileAccordionButton
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              <span>Services</span>
              <FiChevronDown
                size={18}
                style={{
                  transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 180ms ease',
                }}
              />
            </MobileAccordionButton>
            <Collapse
              in={mobileServicesOpen}
              unmountOnExit
              sx={{ flexShrink: 0 }}
            >
              <MobileSubList>
                <MobileSubLink
                  href="/services"
                  style={{ fontWeight: 700, color: tokens.colors.royalPurple }}
                >
                  All {services.length} Services Overview
                </MobileSubLink>
                {services.map((svc) => (
                  <MobileSubLink key={svc.id} href={`/services/${svc.slug}`}>
                    <ServiceIcon iconKey={svc.iconKey} size={15} />
                    <span>{svc.shortTitle}</span>
                  </MobileSubLink>
                ))}
              </MobileSubList>
            </Collapse>

            <MobileLink
              href="/portfolio"
              $active={pathname.startsWith('/portfolio')}
            >
              Portfolio
            </MobileLink>
            <MobileLink href="/academy" $active={pathname.startsWith('/academy')}>
              Tech Academy
            </MobileLink>
            <MobileLink href="/insights" $active={pathname.startsWith('/insights')}>
              Insights
            </MobileLink>
            <MobileLink href="/contact" $active={pathname === '/contact'}>
              Contact
            </MobileLink>
          </MobileNavList>

          <DrawerFooter>
            <PrimaryButtonLink href="/request-a-quote" style={{ width: '100%' }}>
              Request a Quote <FiArrowRight size={17} />
            </PrimaryButtonLink>
            <QuickContactRow>
              <a href={`tel:${settings.primaryPhone}`}>
                <FiPhone size={15} /> Call
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  'Hello HARTITUDEH TECH SOLUTIONS, I have a project enquiry.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp size={16} color="#16A34A" /> WhatsApp
              </a>
            </QuickContactRow>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </HeaderBar>
  );
}
