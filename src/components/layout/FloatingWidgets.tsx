'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import Tooltip from '@mui/material/Tooltip';
import {
  FiArrowUp,
  FiCpu,
  FiMessageCircle,
  FiSend,
  FiX,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { tokens } from '@/styles/tokens';
import type { SiteSettings } from '@/types';
import { buildWhatsAppUrl } from '@/lib/utils/whatsapp';

const ControlsStack = styled.div`
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 950;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

const AiFab = styled.button`
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.22);
  background: ${tokens.gradients.purple};
  color: ${tokens.colors.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(25, 1, 59, 0.36);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${tokens.shadows.goldGlow};
  }
`;

const TopFab = styled.button<{ $visible: boolean }>`
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  background: ${tokens.colors.royalPurple};
  color: ${tokens.colors.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(25, 1, 59, 0.28);
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  pointer-events: ${({ $visible }) => ($visible ? 'auto' : 'none')};
  transform: ${({ $visible }) => ($visible ? 'translateY(0)' : 'translateY(10px)')};
  transition: opacity 200ms ease, transform 200ms ease, background-color 160ms ease;

  &:hover {
    background: ${tokens.colors.royalPurpleHover};
  }
`;

const ChatPanel = styled.div`
  position: fixed;
  right: 22px;
  bottom: 92px;
  z-index: 960;
  width: 360px;
  max-width: calc(100vw - 32px);
  border-radius: 18px;
  overflow: hidden;
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  box-shadow: 0 24px 60px rgba(2, 8, 23, 0.28);
  display: flex;
  flex-direction: column;
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, ${tokens.colors.royalPurple} 0%, ${tokens.colors.navy} 100%);
  color: ${tokens.colors.white};
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const ChatMessages = styled.div`
  padding: 16px;
  max-height: 310px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: ${tokens.colors.surface};
`;

const Bubble = styled.div<{ $from: 'bot' | 'user' }>`
  align-self: ${({ $from }) => ($from === 'user' ? 'flex-end' : 'flex-start')};
  max-width: 86%;
  padding: 11px 14px;
  border-radius: ${({ $from }) =>
    $from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px'};
  background: ${({ $from }) =>
    $from === 'user' ? tokens.colors.royalPurple : tokens.colors.white};
  color: ${({ $from }) =>
    $from === 'user' ? tokens.colors.white : tokens.colors.textPrimary};
  border: ${({ $from }) =>
    $from === 'user' ? 'none' : `1px solid ${tokens.colors.border}`};
  font-size: 0.88rem;
  line-height: 1.55;
`;

const QuickChips = styled.div`
  padding: 10px 14px 4px;
  background: ${tokens.colors.white};
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  border-top: 1px solid ${tokens.colors.border};

  button {
    border: 1px solid ${tokens.colors.borderStrong};
    background: ${tokens.colors.surface};
    color: ${tokens.colors.navy};
    border-radius: 9999px;
    padding: 4px 10px;
    font-size: 0.75rem;
    font-weight: 600;
    cursor: pointer;

    &:hover {
      border-color: ${tokens.colors.gold};
      background: #fffbeb;
    }
  }
`;

const ChatForm = styled.form`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  background: ${tokens.colors.white};

  input {
    flex: 1;
    border: 1px solid ${tokens.colors.borderStrong};
    border-radius: 10px;
    padding: 10px 12px;
    font-size: 0.88rem;
    outline: none;

    &:focus {
      border-color: ${tokens.colors.royalPurple};
    }
  }

  button {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: none;
    background: ${tokens.colors.royalPurple};
    color: ${tokens.colors.white};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }
`;

interface ChatMessage {
  id: string;
  from: 'bot' | 'user';
  text: string;
}

function buildSmartReply(input: string, settings: SiteSettings): string {
  const q = input.toLowerCase();
  if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('how much')) {
    return 'Pricing is tailored transparently to your project scope with zero hidden fees. Visit our Request a Quote page to share your project brief and get a detailed estimate.';
  }
  if (q.includes('academy') || q.includes('course') || q.includes('learn') || q.includes('training')) {
    return 'Our Tech Academy offers beginner-friendly practical courses in Coding & Web Development, Graphic Design, Video Editing, Microsoft Office, and Branding/Packaging in Ajah, Lagos and live online.';
  }
  if (q.includes('time') || q.includes('long') || q.includes('duration')) {
    return 'Simple websites typically take 2–4 weeks, while complex web or mobile applications take 2–6 months depending on scope. We provide clear milestone schedules upfront.';
  }
  if (q.includes('contact') || q.includes('phone') || q.includes('location') || q.includes('address') || q.includes('whatsapp')) {
    return `You can reach us at ${settings.primaryPhone} / ${settings.secondaryPhone}, email ${settings.email}, or visit us at ${settings.address}`;
  }
  if (q.includes('ai') || q.includes('chatbot') || q.includes('automat')) {
    return 'We build custom AI chatbots, website AI integrations, workflow automation, AI customer support, and AI content/image/video/voiceover assistants tailored to your systems.';
  }
  if (q.includes('cyber') || q.includes('security') || q.includes('network') || q.includes('cctv') || q.includes('cloud') || q.includes('devops')) {
    return 'We deliver Cybersecurity & Auditing, Malware Removal, Office Networking, Servers, CCTV & Access Control, and AWS/Azure/Google Cloud & Docker DevOps infrastructure.';
  }
  if (q.includes('print') || q.includes('banner') || q.includes('roll-up') || q.includes('rollup') || q.includes('document') || q.includes('ikota') || q.includes('deliver')) {
    return 'Yes! We print all kinds of documents, colour/B&W prints, spiral/thermal binding, flex banners, roll-up banner stands, flyers, business cards, brochures & packaging — with convenient doorstep delivery around Ikota, Ajah & Lekki, Lagos!';
  }
  if (q.includes('data') || q.includes('analytics') || q.includes('marketing') || q.includes('seo') || q.includes('ecommerce') || q.includes('store')) {
    return 'Yes! Our 15 service divisions include Digital Marketing & SEO, Data Management & BI Analytics, E-commerce Stores & Payment Gateways, and Commercial & Document Printing.';
  }
  if (q.includes('service') || q.includes('offer') || q.includes('web') || q.includes('software') || q.includes('mobile') || q.includes('brand') || q.includes('video')) {
    return 'We render 15 full divisions: Web & Software Development, Mobile Apps, Graphics & Branding, Digital Marketing, AI & Automation, Cybersecurity, Networking & CCTV, Computer Training, Cloud & DevOps, IT Consultancy, Data Analytics, Video Production, E-commerce Tech, and Printing & Publishing (with Ikota doorstep delivery).';
  }
  return 'Thanks for reaching out! Ask me about our services, pricing & quotes, project timelines, Tech Academy courses, or contact details — or click WhatsApp below to speak directly with our team.';
}

export function FloatingWidgets({ settings }: { settings: SiteSettings }) {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      from: 'bot',
      text: "Hi! I'm Hartitudeh AI assistant. Ask me about our software development, branding, video editing, printing, Tech Academy, or how to start a project!",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, chatOpen]);

  function sendPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      from: 'user',
      text: trimmed,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      from: 'bot',
      text: buildSmartReply(trimmed, settings),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  }

  return (
    <>
      {chatOpen && (
        <ChatPanel role="dialog" aria-label="Hartitudeh AI Assistant">
          <ChatHeader>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: 'rgba(251, 191, 36, 0.18)',
                  color: tokens.colors.amber,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FiCpu size={18} />
              </span>
              <div>
                <strong style={{ display: 'block', fontSize: '0.94rem' }}>
                  Hartitudeh AI
                </strong>
                <small style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.75rem' }}>
                  Ask me anything
                </small>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close AI Chat"
              onClick={() => setChatOpen(false)}
              style={{
                border: 'none',
                background: 'rgba(255,255,255,0.12)',
                color: '#fff',
                width: 30,
                height: 30,
                borderRadius: 8,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FiX size={16} />
            </button>
          </ChatHeader>

          <ChatMessages ref={listRef}>
            {messages.map((m) => (
              <Bubble key={m.id} $from={m.from}>
                {m.text}
              </Bubble>
            ))}
          </ChatMessages>

          <QuickChips>
            <button type="button" onClick={() => sendPrompt('What services do you offer?')}>
              Services
            </button>
            <button type="button" onClick={() => sendPrompt('How does pricing work?')}>
              Pricing
            </button>
            <button type="button" onClick={() => sendPrompt('Tell me about Tech Academy')}>
              Tech Academy
            </button>
            <button type="button" onClick={() => sendPrompt('How can I contact you?')}>
              Contact
            </button>
          </QuickChips>

          <ChatForm
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
          >
            <input
              type="text"
              placeholder="Type a message..."
              aria-label="Type a message to Hartitudeh AI"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim()}>
              <FiSend size={15} />
            </button>
          </ChatForm>

          <div
            style={{
              padding: '8px 14px 12px',
              background: tokens.colors.white,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.78rem',
              borderTop: `1px solid ${tokens.colors.border}`,
            }}
          >
            <Link
              href="/request-a-quote"
              onClick={() => setChatOpen(false)}
              style={{ color: tokens.colors.electricBlue, fontWeight: 600 }}
            >
              Request a Quote →
            </Link>
            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                'Hello Hartitudeh Tech Solutions, I would like to discuss a project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#15803D',
                fontWeight: 600,
              }}
            >
              <FaWhatsapp size={14} /> WhatsApp
            </a>
          </div>
        </ChatPanel>
      )}

      <ControlsStack>
        <Tooltip title={chatOpen ? 'Close Hartitudeh AI' : 'Open AI Chat'} placement="left">
          <AiFab
            type="button"
            aria-label="Open AI Chat"
            aria-expanded={chatOpen}
            onClick={() => setChatOpen((v) => !v)}
          >
            {chatOpen ? <FiX size={22} /> : <FiMessageCircle size={23} />}
          </AiFab>
        </Tooltip>

        <Tooltip title="Back to top" placement="left">
          <TopFab
            type="button"
            $visible={showTop}
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <FiArrowUp size={20} />
          </TopFab>
        </Tooltip>
      </ControlsStack>
    </>
  );
}
