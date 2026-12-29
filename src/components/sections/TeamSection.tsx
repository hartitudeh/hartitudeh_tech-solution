'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import {
  FiArrowRight,
  FiAward,
  FiCamera,
  FiCheckCircle,
  FiChevronLeft,
  FiChevronRight,
  FiGlobe,
  FiLayers,
  FiUserCheck,
  FiX,
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { tokens } from '@/styles/tokens';
import {
  TEAM_DEPARTMENTS,
  TEAM_MEMBERS,
  type TeamDepartment,
  type TeamMember,
} from '@/lib/db/teamData';
import { Container } from '@/components/ui/Primitives';
import { RichText } from '@/components/ui/RichText';

const SectionBand = styled.section<{ $tone?: 'surface' | 'white' }>`
  padding: 96px 0;
  background-color: ${({ $tone = 'surface' }) =>
    $tone === 'white' ? tokens.colors.white : tokens.colors.surface};
  border-top: 1px solid ${tokens.colors.border};

  @media (max-width: ${tokens.breakpoints.md}) {
    padding: 68px 0;
  }
`;

const HeaderWrap = styled.div`
  text-align: center;
  max-width: 740px;
  margin: 0 auto 44px;
`;

const GoldEyebrow = styled.span`
  display: inline-block;
  color: ${tokens.colors.gold};
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const DisplayTitle = styled.h2`
  font-family: ${tokens.fonts.display};
  font-size: clamp(2rem, 3.8vw, 2.95rem);
  font-weight: 700;
  color: ${tokens.colors.navy};
  margin-top: 10px;
  line-height: 1.15;

  span {
    background: ${tokens.gradients.goldText};
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subcopy = styled.p`
  margin-top: 14px;
  font-size: 1.03rem;
  line-height: 1.74;
  color: ${tokens.colors.textMuted};
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 42px;
`;

const FilterTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 18px;
  border-radius: ${tokens.radii.pill};
  border: 1.5px solid
    ${({ $active }) => ($active ? tokens.colors.royalPurple : tokens.colors.borderStrong)};
  background: ${({ $active }) =>
    $active ? tokens.colors.royalPurple : tokens.colors.white};
  color: ${({ $active }) => ($active ? tokens.colors.white : tokens.colors.navy)};
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
  transition: all 180ms ease;

  &:hover {
    border-color: ${tokens.colors.gold};
    transform: translateY(-1px);
  }
`;

/* ---------- FOUNDER SPOTLIGHT CARD ---------- */

const FounderSpotlight = styled.article`
  position: relative;
  overflow: hidden;
  border-radius: 26px;
  background: ${tokens.gradients.purpleBanner};
  background-image: radial-gradient(
      circle at 92% 14%,
      rgba(198, 137, 16, 0.25),
      transparent 46%
    ),
    radial-gradient(circle at 8% 88%, rgba(55, 10, 118, 0.58), transparent 46%),
    ${tokens.gradients.purpleBanner};
  border: 1px solid rgba(198, 137, 16, 0.34);
  box-shadow: ${tokens.shadows.lg};
  padding: 36px;
  margin-bottom: 36px;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 38px;
  align-items: center;
  color: ${tokens.colors.white};

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: 1fr;
    padding: 28px 22px;
    gap: 26px;
  }
`;

const FounderPortrait = styled.div`
  position: relative;
  width: 100%;
  max-width: 300px;
  aspect-ratio: 4 / 5;
  border-radius: 20px;
  overflow: hidden;
  border: 2px solid rgba(251, 191, 36, 0.48);
  box-shadow: 0 20px 44px rgba(2, 6, 23, 0.48);
  margin: 0 auto;

  img {
    object-fit: cover;
    object-position: top center;
  }
`;

const FounderQuote = styled.blockquote`
  margin: 18px 0 22px;
  padding: 14px 18px;
  border-left: 3px solid ${tokens.colors.amber};
  background: rgba(255, 255, 255, 0.06);
  border-radius: 0 12px 12px 0;
  font-family: ${tokens.fonts.display};
  font-style: italic;
  font-size: 1.04rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.94);
`;

/* ---------- SPECIALIST CARDS GRID ---------- */

const SquadGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const MemberCard = styled.article`
  border-radius: 22px;
  overflow: hidden;
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  box-shadow: ${tokens.shadows.xs};
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition: transform 240ms ease, border-color 240ms ease, box-shadow 240ms ease;

  &:hover {
    transform: translateY(-6px);
    border-color: rgba(198, 137, 16, 0.55);
    box-shadow: ${tokens.shadows.goldHover};
  }
`;

const PortraitBox = styled.div`
  position: relative;
  aspect-ratio: 4 / 4.4;
  background: ${tokens.colors.navyDeep};
  overflow: hidden;

  img {
    object-fit: cover;
    object-position: top center;
    transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  ${MemberCard}:hover & img {
    transform: scale(1.06);
  }
`;

const DeptPill = styled.span`
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;
  padding: 5px 12px;
  border-radius: ${tokens.radii.pill};
  background: rgba(25, 1, 59, 0.86);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(251, 191, 36, 0.42);
  color: ${tokens.colors.amberLight};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const HoverDrawer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(
    to top,
    rgba(25, 1, 59, 0.94) 0%,
    rgba(2, 6, 23, 0.42) 48%,
    transparent 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 18px;
  opacity: 0;
  transition: opacity 260ms ease;

  ${MemberCard}:hover &,
  ${MemberCard}:focus-within & {
    opacity: 1;
  }
`;

const CardInfo = styled.div`
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;

  h3 {
    font-family: ${tokens.fonts.display};
    font-size: 1.24rem;
    color: ${tokens.colors.navy};
    line-height: 1.25;
  }
`;

const RoleLine = styled.span`
  font-size: 0.84rem;
  font-weight: 700;
  color: ${tokens.colors.gold};
`;

const BioCopy = styled.p`
  font-size: 0.91rem;
  line-height: 1.65;
  color: ${tokens.colors.textMuted};
  flex: 1;
`;

const SkillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
`;

const CardFooterSocials = styled.div`
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid ${tokens.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const HandleText = styled.span`
  font-size: 0.78rem;
  font-weight: 600;
  color: ${tokens.colors.textMuted};
  letter-spacing: 0.01em;
`;

const LightSocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;

  a {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: ${tokens.colors.surface};
    border: 1px solid ${tokens.colors.border};
    color: ${tokens.colors.navy};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 160ms ease;

    &:hover {
      background: ${tokens.colors.royalPurple};
      border-color: ${tokens.colors.royalPurple};
      color: ${tokens.colors.amber};
      transform: translateY(-1px);
    }
  }
`;

const SkillTag = styled.span`
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  background: ${tokens.colors.surface};
  border: 1px solid ${tokens.colors.border};
  color: ${tokens.colors.navy};
`;

/* ---------- PROFILE MODAL ---------- */

const ModalGrid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.25fr;
  background: ${tokens.colors.white};

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const ModalMedia = styled.div`
  position: relative;
  min-height: 400px;
  background: ${tokens.colors.navyDeep};
  overflow: hidden;

  img {
    object-fit: cover;
    object-position: top center;
    transition: opacity 260ms ease, transform 320ms ease;
  }
`;

const PhotoModeBar = styled.div`
  position: absolute;
  left: 14px;
  bottom: 14px;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px;
  border-radius: ${tokens.radii.pill};
  background: rgba(2, 6, 23, 0.72);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
`;

const PhotoModeBtn = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: ${tokens.radii.pill};
  border: none;
  cursor: pointer;
  font-size: 0.74rem;
  font-weight: 700;
  background: ${({ $active }) =>
    $active ? tokens.colors.gold : 'transparent'};
  color: ${tokens.colors.white};
  transition: background-color 160ms ease;

  &:hover {
    background: ${({ $active }) =>
      $active ? tokens.colors.gold : 'rgba(255, 255, 255, 0.15)'};
  }
`;

const ModalSwitcherBar = styled.div`
  padding: 14px 22px;
  background: ${tokens.colors.surface};
  border-top: 1px solid ${tokens.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const AvatarStrip = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 0;
`;

const AvatarChip = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px 4px 4px;
  border-radius: ${tokens.radii.pill};
  border: 1.5px solid
    ${({ $active }) => ($active ? tokens.colors.gold : tokens.colors.borderStrong)};
  background: ${({ $active }) =>
    $active ? tokens.colors.royalPurple : tokens.colors.white};
  color: ${({ $active }) => ($active ? tokens.colors.white : tokens.colors.navy)};
  cursor: pointer;
  flex-shrink: 0;
  transition: all 160ms ease;

  &:hover {
    border-color: ${tokens.colors.gold};
  }

  span {
    font-size: 0.76rem;
    font-weight: 600;
    max-width: 110px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const NavCircleBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid ${tokens.colors.borderStrong};
  background: ${tokens.colors.white};
  color: ${tokens.colors.navy};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 160ms ease;

  &:hover {
    background: ${tokens.colors.royalPurple};
    border-color: ${tokens.colors.royalPurple};
    color: ${tokens.colors.amber};
  }
`;

const ModalBody = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 14px;

  @media (max-width: ${tokens.breakpoints.sm}) {
    padding: 22px;
  }
`;

const GoldBtnLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 10px;
  background: ${tokens.gradients.goldCta};
  color: ${tokens.colors.white};
  font-weight: 700;
  font-size: 0.92rem;
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: ${tokens.shadows.goldGlow};
  }
`;

const GhostLightBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border-radius: 10px;
  border: 1.5px solid rgba(251, 191, 36, 0.45);
  background: rgba(255, 255, 255, 0.08);
  color: ${tokens.colors.white};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 160ms ease, border-color 160ms ease;

  &:hover {
    background: rgba(251, 191, 36, 0.2);
    border-color: ${tokens.colors.amber};
  }
`;

const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  a {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: ${tokens.colors.white};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 160ms ease;

    &:hover {
      background: ${tokens.colors.gold};
      border-color: ${tokens.colors.gold};
    }
  }
`;

export function TeamSection({
  tone = 'surface',
  showFullPageLink = false,
  compactHeader = false,
}: {
  tone?: 'surface' | 'white';
  showFullPageLink?: boolean;
  compactHeader?: boolean;
}) {
  const [activeDept, setActiveDept] = useState<'All' | TeamDepartment>('All');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [photoVariant, setPhotoVariant] = useState<'modal' | 'portrait'>('modal');

  function openMemberProfile(member: TeamMember) {
    setSelectedMember(member);
    setPhotoVariant('modal');
  }

  function stepSelectedMember(delta: number) {
    if (!selectedMember) return;
    const idx = TEAM_MEMBERS.findIndex((m) => m.id === selectedMember.id);
    if (idx === -1) return;
    const nextIdx = (idx + delta + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
    setSelectedMember(TEAM_MEMBERS[nextIdx]);
    setPhotoVariant('modal');
  }

  const founder = TEAM_MEMBERS.find((m) => m.isFounder);
  const specialists = useMemo(() => {
    const others = TEAM_MEMBERS.filter((m) => !m.isFounder);
    if (activeDept === 'All') return others;
    if (activeDept === 'Leadership') return [];
    return others.filter((m) => m.department === activeDept);
  }, [activeDept]);

  const showFounderBanner =
    Boolean(founder) && (activeDept === 'All' || activeDept === 'Leadership');

  return (
    <SectionBand $tone={tone} id="team">
      <Container>
        <HeaderWrap data-aos="fade-up">
          <GoldEyebrow>Our Multidisciplinary Squad</GoldEyebrow>
          <DisplayTitle>
            {compactHeader ? (
              <>
                Meet The <span>Specialists</span>
              </>
            ) : (
              <>
                The Minds <span>Bringing Imaginations to Life</span>
              </>
            )}
          </DisplayTitle>
          <Subcopy>
            <RichText text="Engineers, designers, AI builders, security analysts, video producers, and educators united under **one studio standard**—collaborating directly with you from **concept to launch**." />
          </Subcopy>
        </HeaderWrap>

        <FilterBar role="tablist" aria-label="Filter team by department">
          {TEAM_DEPARTMENTS.map((dept) => {
            const count =
              dept === 'All'
                ? TEAM_MEMBERS.length
                : TEAM_MEMBERS.filter((m) => m.department === dept).length;
            return (
              <FilterTab
                key={dept}
                type="button"
                role="tab"
                aria-selected={activeDept === dept}
                $active={activeDept === dept}
                onClick={() => setActiveDept(dept)}
              >
                <span>{dept === 'All' ? 'All Specialists' : dept}</span>
                <span
                  style={{
                    fontSize: '0.74rem',
                    opacity: 0.78,
                  }}
                >
                  ({count})
                </span>
              </FilterTab>
            );
          })}
        </FilterBar>

        {/* EXECUTIVE FOUNDER SPOTLIGHT */}
        {showFounderBanner && founder && (
          <FounderSpotlight data-aos="fade-up">
            <FounderPortrait>
              <Image
                src={founder.image}
                alt={founder.name}
                fill
                sizes="(max-width: 1024px) 100vw, 300px"
              />
            </FounderPortrait>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <Chip
                  icon={<FiAward size={14} color={tokens.colors.amber} />}
                  label="Founder & Executive Leadership"
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(251, 191, 36, 0.16)',
                    border: '1px solid rgba(251, 191, 36, 0.42)',
                    color: tokens.colors.amberLight,
                    px: 0.75,
                  }}
                />
              </div>

              <h3
                style={{
                  fontFamily: tokens.fonts.display,
                  fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                  color: tokens.colors.white,
                  marginTop: 14,
                }}
              >
                {founder.name}
              </h3>
              <p
                style={{
                  color: tokens.colors.amber,
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  marginTop: 4,
                }}
              >
                {founder.role}
              </p>

              <p
                style={{
                  marginTop: 14,
                  color: tokens.colors.textOnDarkMuted,
                  lineHeight: 1.74,
                  fontSize: '0.98rem',
                }}
              >
                <RichText text={founder.shortBio} onDark />
              </p>

              <FounderQuote>&ldquo;{founder.quote}&rdquo;</FounderQuote>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <GhostLightBtn
                    type="button"
                    onClick={() => openMemberProfile(founder)}
                  >
                    Read Full Profile <FiArrowRight size={15} />
                  </GhostLightBtn>
                  <GoldBtnLink href="/contact">Partner With Leadership</GoldBtnLink>
                </div>

                {founder.socials && (
                  <SocialRow aria-label="Founder social profiles">
                    {founder.socials.handle && (
                      <span
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: tokens.colors.amberLight,
                          marginRight: 4,
                        }}
                      >
                        {founder.socials.handle}
                      </span>
                    )}
                    {founder.socials.linkedin && (
                      <a
                        href={founder.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                      >
                        <FaLinkedinIn size={15} />
                      </a>
                    )}
                    {founder.socials.twitter && (
                      <a
                        href={founder.socials.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X / Twitter"
                      >
                        <FaXTwitter size={15} />
                      </a>
                    )}
                    {founder.socials.youtube && (
                      <a
                        href={founder.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="YouTube"
                      >
                        <FaYoutube size={16} />
                      </a>
                    )}
                    {founder.socials.instagram && (
                      <a
                        href={founder.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                      >
                        <FaInstagram size={15} />
                      </a>
                    )}
                    {founder.socials.facebook && (
                      <a
                        href={founder.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                      >
                        <FaFacebookF size={14} />
                      </a>
                    )}
                    {founder.socials.website && (
                      <a
                        href={founder.socials.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Website"
                      >
                        <FiGlobe size={15} />
                      </a>
                    )}
                  </SocialRow>
                )}
              </div>
            </div>
          </FounderSpotlight>
        )}

        {/* SPECIALIST SQUAD CARDS */}
        {specialists.length > 0 && (
          <SquadGrid>
            {specialists.map((member, idx) => (
              <MemberCard
                key={member.id}
                tabIndex={0}
                role="button"
                aria-label={`View profile for ${member.name}`}
                onClick={() => openMemberProfile(member)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openMemberProfile(member);
                  }
                }}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 3) * 65, 195)}
              >
                <PortraitBox>
                  <DeptPill>{member.department}</DeptPill>
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <HoverDrawer>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                        marginBottom: 12,
                      }}
                    >
                      {member.skills.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            padding: '4px 9px',
                            borderRadius: 999,
                            background: 'rgba(255,255,255,0.14)',
                            color: '#FFFFFF',
                            backdropFilter: 'blur(6px)',
                          }}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 7,
                        color: tokens.colors.amber,
                        fontWeight: 700,
                        fontSize: '0.88rem',
                      }}
                    >
                      Inspect Full Profile <FiArrowRight size={15} />
                    </span>
                  </HoverDrawer>
                </PortraitBox>

                <CardInfo>
                  <h3>{member.name}</h3>
                  <RoleLine>{member.role}</RoleLine>
                  <BioCopy>
                    <RichText text={member.shortBio} />
                  </BioCopy>
                  <SkillRow>
                    {member.skills.slice(0, 3).map((sk) => (
                      <SkillTag key={sk}>{sk}</SkillTag>
                    ))}
                  </SkillRow>

                  {member.socials && (
                    <CardFooterSocials onClick={(e) => e.stopPropagation()}>
                      <HandleText>{member.socials.handle || '@hartitudehtech'}</HandleText>
                      <LightSocialRow aria-label={`${member.name} social media`}>
                        {member.socials.linkedin && (
                          <a
                            href={member.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                          >
                            <FaLinkedinIn size={13} />
                          </a>
                        )}
                        {member.socials.twitter && (
                          <a
                            href={member.socials.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on X`}
                          >
                            <FaXTwitter size={13} />
                          </a>
                        )}
                        {member.socials.github && (
                          <a
                            href={member.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on GitHub`}
                          >
                            <FaGithub size={14} />
                          </a>
                        )}
                        {member.socials.instagram && (
                          <a
                            href={member.socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on Instagram`}
                          >
                            <FaInstagram size={13} />
                          </a>
                        )}
                        {member.socials.youtube && (
                          <a
                            href={member.socials.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on YouTube`}
                          >
                            <FaYoutube size={14} />
                          </a>
                        )}
                        {member.socials.facebook && (
                          <a
                            href={member.socials.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on Facebook`}
                          >
                            <FaFacebookF size={12} />
                          </a>
                        )}
                      </LightSocialRow>
                    </CardFooterSocials>
                  )}
                </CardInfo>
              </MemberCard>
            ))}
          </SquadGrid>
        )}

        <p
          style={{
            marginTop: 26,
            textAlign: 'center',
            fontSize: '0.84rem',
            color: tokens.colors.textMuted,
          }}
        >
          Click any team member card to explore their studio photo, full bio, core
          expertise, and social links.
        </p>

        {showFullPageLink && (
          <div style={{ textAlign: 'center', marginTop: 28 }} data-aos="fade-up">
            <GoldBtnLink href="/team" style={{ padding: '14px 30px' }}>
              Explore Full Team &amp; Culture Page <FiArrowRight size={17} />
            </GoldBtnLink>
          </div>
        )}
      </Container>

      {/* INTERACTIVE EXECUTIVE PROFILE DIALOG */}
      <Dialog
        open={Boolean(selectedMember)}
        onClose={() => setSelectedMember(null)}
        maxWidth="md"
        fullWidth
        aria-label="Team member profile"
      >
        {selectedMember && (
          <div style={{ position: 'relative' }}>
            <IconButton
              aria-label="Close profile modal"
              onClick={() => setSelectedMember(null)}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                backgroundColor: 'rgba(25, 1, 59, 0.85)',
                color: '#fff',
                '&:hover': { backgroundColor: tokens.colors.gold },
              }}
            >
              <FiX size={20} />
            </IconButton>

            <ModalGrid>
              <ModalMedia>
                <Image
                  key={`${selectedMember.id}-${photoVariant}`}
                  src={
                    photoVariant === 'modal'
                      ? selectedMember.modalImage
                      : selectedMember.image
                  }
                  alt={selectedMember.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <PhotoModeBar aria-label="Switch team photo view">
                  <PhotoModeBtn
                    type="button"
                    $active={photoVariant === 'modal'}
                    onClick={() => setPhotoVariant('modal')}
                  >
                    <FiCamera size={12} /> In Action
                  </PhotoModeBtn>
                  <PhotoModeBtn
                    type="button"
                    $active={photoVariant === 'portrait'}
                    onClick={() => setPhotoVariant('portrait')}
                  >
                    Portrait
                  </PhotoModeBtn>
                </PhotoModeBar>
              </ModalMedia>

              <ModalBody>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                  <Chip
                    icon={<FiUserCheck size={13} color={tokens.colors.gold} />}
                    label={selectedMember.department}
                    size="small"
                    sx={{
                      backgroundColor: tokens.colors.goldSoft,
                      color: tokens.colors.goldDark,
                      border: `1px solid ${tokens.colors.goldBorder}`,
                    }}
                  />
                  {selectedMember.isRoleProfile && (
                    <Chip
                      label="Practice Lead Role"
                      size="small"
                      sx={{
                        backgroundColor: tokens.colors.surface,
                        color: tokens.colors.textMuted,
                      }}
                    />
                  )}
                </div>

                <h3
                  style={{
                    fontFamily: tokens.fonts.display,
                    fontSize: '1.65rem',
                    color: tokens.colors.navy,
                  }}
                >
                  {selectedMember.name}
                </h3>
                <RoleLine style={{ fontSize: '0.94rem' }}>{selectedMember.role}</RoleLine>

                <blockquote
                  style={{
                    margin: '4px 0',
                    padding: '10px 14px',
                    borderLeft: `3px solid ${tokens.colors.gold}`,
                    background: tokens.colors.surface,
                    borderRadius: '0 8px 8px 0',
                    fontFamily: tokens.fonts.display,
                    fontStyle: 'italic',
                    color: tokens.colors.navy,
                    fontSize: '0.95rem',
                  }}
                >
                  &ldquo;{selectedMember.quote}&rdquo;
                </blockquote>

                {selectedMember.fullBio.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: '0.93rem',
                      lineHeight: 1.72,
                      color: tokens.colors.textMuted,
                    }}
                  >
                    <RichText text={p} />
                  </p>
                ))}

                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.09em',
                      color: tokens.colors.goldDark,
                      marginBottom: 8,
                    }}
                  >
                    <FiLayers size={14} /> Divisions Led
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {selectedMember.divisionsLed.map((div) => (
                      <span
                        key={div}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          color: tokens.colors.navy,
                        }}
                      >
                        <FiCheckCircle size={15} color={tokens.colors.gold} /> {div}
                      </span>
                    ))}
                  </div>
                </div>

                <SkillRow>
                  {selectedMember.skills.map((sk) => (
                    <SkillTag key={sk}>{sk}</SkillTag>
                  ))}
                </SkillRow>

                {selectedMember.socials && (
                  <CardFooterSocials style={{ marginTop: 4 }}>
                    <HandleText>{selectedMember.socials.handle || '@hartitudehtech'}</HandleText>
                    <LightSocialRow aria-label={`${selectedMember.name} social media links`}>
                      {selectedMember.socials.linkedin && (
                        <a
                          href={selectedMember.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedinIn size={13} />
                        </a>
                      )}
                      {selectedMember.socials.twitter && (
                        <a
                          href={selectedMember.socials.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="X / Twitter"
                        >
                          <FaXTwitter size={13} />
                        </a>
                      )}
                      {selectedMember.socials.github && (
                        <a
                          href={selectedMember.socials.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub"
                        >
                          <FaGithub size={14} />
                        </a>
                      )}
                      {selectedMember.socials.instagram && (
                        <a
                          href={selectedMember.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                        >
                          <FaInstagram size={13} />
                        </a>
                      )}
                      {selectedMember.socials.youtube && (
                        <a
                          href={selectedMember.socials.youtube}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="YouTube"
                        >
                          <FaYoutube size={14} />
                        </a>
                      )}
                      {selectedMember.socials.facebook && (
                        <a
                          href={selectedMember.socials.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Facebook"
                        >
                          <FaFacebookF size={12} />
                        </a>
                      )}
                      {selectedMember.socials.website && (
                        <a
                          href={selectedMember.socials.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Website"
                        >
                          <FiGlobe size={13} />
                        </a>
                      )}
                    </LightSocialRow>
                  </CardFooterSocials>
                )}

                <div style={{ marginTop: 10 }}>
                  <GoldBtnLink
                    href={`/request-a-quote?service=${encodeURIComponent(
                      selectedMember.quoteServiceParam
                    )}`}
                    onClick={() => setSelectedMember(null)}
                  >
                    Work With This Practice <FiArrowRight size={15} />
                  </GoldBtnLink>
                </div>
              </ModalBody>
            </ModalGrid>

            <ModalSwitcherBar>
              <AvatarStrip role="tablist" aria-label="Switch team member">
                {TEAM_MEMBERS.map((m) => {
                  const isActive = m.id === selectedMember.id;
                  return (
                    <AvatarChip
                      key={m.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      $active={isActive}
                      onClick={() => openMemberProfile(m)}
                    >
                      <Image
                        src={m.image}
                        alt={m.name}
                        width={26}
                        height={26}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          objectPosition: 'top center',
                        }}
                      />
                      <span>{m.name.split(' ')[0]}</span>
                    </AvatarChip>
                  );
                })}
              </AvatarStrip>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <NavCircleBtn
                  type="button"
                  aria-label="Previous team member"
                  onClick={() => stepSelectedMember(-1)}
                >
                  <FiChevronLeft size={17} />
                </NavCircleBtn>
                <NavCircleBtn
                  type="button"
                  aria-label="Next team member"
                  onClick={() => stepSelectedMember(1)}
                >
                  <FiChevronRight size={17} />
                </NavCircleBtn>
              </div>
            </ModalSwitcherBar>
          </div>
        )}
      </Dialog>
    </SectionBand>
  );
}
