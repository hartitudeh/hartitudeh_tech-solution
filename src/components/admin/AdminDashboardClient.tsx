'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Snackbar from '@mui/material/Snackbar';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import {
  FiActivity,
  FiBookOpen,
  FiBriefcase,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiInbox,
  FiLayers,
  FiLogOut,
  FiMessageSquare,
  FiPlus,
  FiSettings,
  FiShield,
  FiUsers,
} from 'react-icons/fi';
import { tokens } from '@/styles/tokens';
import type {
  AdminRole,
  Article,
  AuditLog,
  ContactEnquiry,
  Course,
  CourseEnquiry,
  EnquiryStatus,
  Project,
  PublicAdminUser,
  PublishStatus,
  Service,
  ServiceCategory,
  SiteSettings,
  Testimonial,
} from '@/types';
import { BrandLogo } from '@/components/ui/BrandLogo';

const AdminShell = styled.div`
  min-height: 100vh;
  background: ${tokens.colors.surface};
`;

const TopBar = styled.header`
  background: ${tokens.gradients.purpleBanner};
  color: ${tokens.colors.white};
  padding: 14px 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;

const Workspace = styled.div`
  max-width: 1320px;
  margin: 0 auto;
  padding: 28px 24px 64px;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 26px;

  @media (max-width: ${tokens.breakpoints.lg}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${tokens.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.md};
  padding: 20px;

  small {
    display: block;
    color: ${tokens.colors.textMuted};
    font-weight: 600;
    font-size: 0.82rem;
  }

  strong {
    display: block;
    margin-top: 8px;
    font-family: ${tokens.fonts.heading};
    font-size: 1.85rem;
    color: ${tokens.colors.navy};
  }
`;

const Panel = styled.div`
  background: ${tokens.colors.white};
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.lg};
  padding: 24px;
  margin-top: 20px;
`;

const RowCard = styled.div`
  border: 1px solid ${tokens.colors.border};
  border-radius: ${tokens.radii.md};
  padding: 16px 18px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  background: ${tokens.colors.white};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${tokens.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

interface OverviewPayload {
  currentUser: { id: string; name: string; email: string; role: AdminRole };
  summary: {
    totalContactEnquiries: number | null;
    newContactEnquiries: number | null;
    totalCourseEnquiries: number | null;
    newCourseEnquiries: number | null;
    publishedServices: number;
    publishedProjects: number;
    publishedCourses: number;
    publishedArticles: number;
  };
  serviceCategories: ServiceCategory[];
  services: Service[];
  projects: Project[];
  courses: Course[];
  articles: Article[];
  testimonials: Testimonial[];
  contactEnquiries: ContactEnquiry[];
  courseEnquiries: CourseEnquiry[];
  siteSettings: SiteSettings | null;
  adminUsers: PublicAdminUser[];
  auditLogs: AuditLog[];
}

export function AdminDashboardClient() {
  const router = useRouter();
  const [data, setData] = useState<OverviewPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [toast, setToast] = useState<{ msg: string; severity: 'success' | 'error' } | null>(null);

  // Quick-add form states
  const [newArticle, setNewArticle] = useState({
    title: '',
    slug: '',
    category: 'Web Development',
    excerpt: '',
    bodyText: '',
    status: 'DRAFT' as PublishStatus,
  });
  const [newTestimonial, setNewTestimonial] = useState({
    customerName: '',
    roleCompany: '',
    serviceContext: 'Software & Web Development',
    quote: '',
    permissionConfirmed: false,
    status: 'DRAFT' as PublishStatus,
  });
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: 'EDITOR' as AdminRole,
  });
  const [settingsForm, setSettingsForm] = useState<SiteSettings | null>(null);
  const [enquirySearch, setEnquirySearch] = useState('');

  const loadOverview = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/overview', { cache: 'no-store' });
      if (res.status === 401) {
        router.push('/admin/login');
        return;
      }
      const json = await res.json();
      if (json.success) {
        setData(json.data);
        if (json.data.siteSettings) {
          setSettingsForm(json.data.siteSettings);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  async function callAdminApi(url: string, method: string, body: unknown, okMessage: string) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      setToast({ msg: json.error || 'Action failed.', severity: 'error' });
      return false;
    }
    setToast({ msg: okMessage, severity: 'success' });
    await loadOverview();
    return true;
  }

  if (loading || !data) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </div>
    );
  }

  const role = data.currentUser.role;
  const isAdminOrOwner = role === 'ADMIN' || role === 'OWNER';
  const isOwner = role === 'OWNER';

  const filteredContactEnquiries = data.contactEnquiries.filter((e) => {
    const q = enquirySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      e.name.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.subject.toLowerCase().includes(q) ||
      (e.service || '').toLowerCase().includes(q)
    );
  });

  return (
    <AdminShell>
      <TopBar>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <BrandLogo variant="light" />
          <Chip
            icon={<FiShield size={13} color={tokens.colors.teal} />}
            label={`${data.currentUser.role} — ${data.currentUser.name}`}
            size="small"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              color: '#fff',
              px: 0.5,
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link
            href="/"
            target="_blank"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: tokens.colors.teal,
              fontSize: '0.88rem',
              fontWeight: 600,
            }}
          >
            View Live Site <FiExternalLink size={14} />
          </Link>
          <Button
            variant="outlined"
            size="small"
            onClick={handleLogout}
            startIcon={<FiLogOut size={15} />}
            sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}
          >
            Sign Out
          </Button>
        </div>
      </TopBar>

      <Workspace>
        <StatsGrid>
          <StatCard>
            <small>Published Services</small>
            <strong>{data.summary.publishedServices}</strong>
          </StatCard>
          <StatCard>
            <small>Published Portfolio Items</small>
            <strong>{data.summary.publishedProjects}</strong>
          </StatCard>
          <StatCard>
            <small>Published Academy Courses</small>
            <strong>{data.summary.publishedCourses}</strong>
          </StatCard>
          <StatCard>
            <small>
              {isAdminOrOwner ? 'Project & Contact Enquiries' : 'Published Insights'}
            </small>
            <strong>
              {isAdminOrOwner
                ? `${data.summary.totalContactEnquiries ?? 0} (${data.summary.newContactEnquiries ?? 0} new)`
                : data.summary.publishedArticles}
            </strong>
          </StatCard>
        </StatsGrid>

        <div
          style={{
            background: tokens.colors.white,
            borderRadius: 12,
            border: `1px solid ${tokens.colors.border}`,
          }}
        >
          <Tabs
            value={tab}
            onChange={(_e, next) => setTab(next)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab icon={<FiActivity size={16} />} iconPosition="start" label="Overview & Audit" />
            <Tab icon={<FiLayers size={16} />} iconPosition="start" label="Services" />
            <Tab icon={<FiBriefcase size={16} />} iconPosition="start" label="Portfolio" />
            <Tab icon={<FiBookOpen size={16} />} iconPosition="start" label="Tech Academy" />
            <Tab icon={<FiFileText size={16} />} iconPosition="start" label="Insights" />
            <Tab icon={<FiMessageSquare size={16} />} iconPosition="start" label="Testimonials" />
            {isAdminOrOwner && (
              <Tab icon={<FiInbox size={16} />} iconPosition="start" label="Enquiries" />
            )}
            {isAdminOrOwner && (
              <Tab icon={<FiSettings size={16} />} iconPosition="start" label="Site Settings" />
            )}
            {isOwner && (
              <Tab icon={<FiUsers size={16} />} iconPosition="start" label="Users & Roles" />
            )}
          </Tabs>
        </div>

        {/* TAB 0: OVERVIEW & AUDIT */}
        {tab === 0 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 12 }}>
              CMS Operational Overview
            </h2>
            <p style={{ color: tokens.colors.textMuted, marginBottom: 20 }}>
              Signed in as <strong>{data.currentUser.email}</strong> ({data.currentUser.role}).
              All administrative mutations are protected by server-side RBAC and recorded in
              the audit trail below.
            </p>
            {isAdminOrOwner ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <h3 style={{ fontSize: '1rem', color: tokens.colors.navy }}>Recent Audit Trail</h3>
                {data.auditLogs.map((log) => (
                  <RowCard key={log.id}>
                    <div>
                      <strong style={{ color: tokens.colors.navy }}>
                        [{log.action}] {log.entity}
                      </strong>
                      <p style={{ fontSize: '0.88rem', color: tokens.colors.textMuted, marginTop: 3 }}>
                        {log.summary}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', fontSize: '0.8rem', color: tokens.colors.textMuted }}>
                      <div>{log.actorEmail} ({log.actorRole})</div>
                      <div>{new Date(log.createdAt).toLocaleString('en-NG')}</div>
                    </div>
                  </RowCard>
                ))}
              </div>
            ) : (
              <Alert severity="info">
                Editor role active: you can create and update Portfolio items and Insights
                articles. Contact an Admin or Owner for enquiry exports, site settings, or
                user management.
              </Alert>
            )}
          </Panel>
        )}

        {/* TAB 1: SERVICES */}
        {tab === 1 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Services Management
            </h2>
            {!isAdminOrOwner && (
              <Alert severity="info" sx={{ mb: 2 }}>
                Service publishing requires Admin or Owner permissions.
              </Alert>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.services.map((svc) => (
                <RowCard key={svc.id}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <strong style={{ color: tokens.colors.navy }}>{svc.title}</strong>
                      <Chip
                        label={svc.status}
                        size="small"
                        color={svc.status === 'PUBLISHED' ? 'success' : 'default'}
                      />
                    </div>
                    <p style={{ fontSize: '0.86rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                      Route: <code>/services/{svc.slug}</code> &bull; Order: #{svc.sortOrder}
                    </p>
                  </div>
                  {isAdminOrOwner && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() =>
                          callAdminApi(
                            '/api/admin/services',
                            'PATCH',
                            {
                              id: svc.id,
                              status: svc.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED',
                            },
                            `Updated ${svc.title} status.`
                          )
                        }
                      >
                        {svc.status === 'PUBLISHED' ? 'Hide (Draft)' : 'Publish'}
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="secondary"
                        onClick={() =>
                          callAdminApi(
                            '/api/admin/services',
                            'PATCH',
                            { id: svc.id, status: 'ARCHIVED' },
                            `Archived ${svc.title}.`
                          )
                        }
                      >
                        Archive
                      </Button>
                    </div>
                  )}
                </RowCard>
              ))}
            </div>
          </Panel>
        )}

        {/* TAB 2: PORTFOLIO */}
        {tab === 2 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Portfolio &amp; Case Studies
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.projects.map((p) => (
                <RowCard key={p.id}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong style={{ color: tokens.colors.navy }}>{p.title}</strong>
                      <Chip label={p.category} size="small" />
                      <Chip
                        label={p.status}
                        size="small"
                        color={p.status === 'PUBLISHED' ? 'success' : 'default'}
                      />
                      {p.featured && <Chip label="Featured" size="small" color="primary" />}
                      {p.isSamplePlaceholder && (
                        <Chip label="Placeholder" size="small" color="warning" />
                      )}
                    </div>
                    <p style={{ fontSize: '0.86rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                      {p.summary}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        callAdminApi(
                          '/api/admin/projects',
                          'PATCH',
                          { id: p.id, featured: !p.featured },
                          `Toggled featured state for "${p.title}".`
                        )
                      }
                    >
                      {p.featured ? 'Unfeature' : 'Feature'}
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        callAdminApi(
                          '/api/admin/projects',
                          'PATCH',
                          {
                            id: p.id,
                            status: p.status === 'PUBLISHED' ? 'ARCHIVED' : 'PUBLISHED',
                          },
                          `Updated "${p.title}" status.`
                        )
                      }
                    >
                      {p.status === 'PUBLISHED' ? 'Archive' : 'Publish'}
                    </Button>
                  </div>
                </RowCard>
              ))}
            </div>
          </Panel>
        )}

        {/* TAB 3: TECH ACADEMY */}
        {tab === 3 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Tech Academy Course Catalogue
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.courses.map((c) => (
                <RowCard key={c.id}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong style={{ color: tokens.colors.navy }}>{c.title}</strong>
                      <Chip label={c.level} size="small" />
                      <Chip
                        label={c.status}
                        size="small"
                        color={c.status === 'PUBLISHED' ? 'success' : 'default'}
                      />
                    </div>
                    <p style={{ fontSize: '0.85rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                      {c.deliveryMode} &bull; {c.duration} &bull; Fee: {c.fee}
                    </p>
                  </div>
                  {isAdminOrOwner && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        callAdminApi(
                          '/api/admin/courses',
                          'PATCH',
                          {
                            id: c.id,
                            status: c.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED',
                          },
                          `Updated "${c.title}" status.`
                        )
                      }
                    >
                      {c.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                    </Button>
                  )}
                </RowCard>
              ))}
            </div>
          </Panel>
        )}

        {/* TAB 4: INSIGHTS */}
        {tab === 4 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Insights &amp; Articles Publisher
            </h2>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await callAdminApi(
                  '/api/admin/articles',
                  'POST',
                  {
                    title: newArticle.title,
                    slug:
                      newArticle.slug ||
                      newArticle.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-')
                        .replace(/(^-|-$)/g, ''),
                    category: newArticle.category,
                    excerpt: newArticle.excerpt,
                    body: newArticle.bodyText
                      .split('\n\n')
                      .map((p) => p.trim())
                      .filter(Boolean),
                    author: data.currentUser.name,
                    coverImage: '/images/service-web.jpg',
                    status: newArticle.status,
                  },
                  'Article saved successfully.'
                );
                if (ok) {
                  setNewArticle({
                    title: '',
                    slug: '',
                    category: 'Web Development',
                    excerpt: '',
                    bodyText: '',
                    status: 'DRAFT',
                  });
                }
              }}
              style={{
                padding: 20,
                borderRadius: 12,
                background: tokens.colors.surface,
                marginBottom: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <strong style={{ color: tokens.colors.navy }}>Create New Article</strong>
              <FormGrid>
                <TextField
                  required
                  size="small"
                  label="Article Title"
                  value={newArticle.title}
                  onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                />
                <TextField
                  size="small"
                  label="URL Slug (auto-generated if blank)"
                  value={newArticle.slug}
                  onChange={(e) => setNewArticle({ ...newArticle, slug: e.target.value })}
                />
                <TextField
                  size="small"
                  label="Category"
                  value={newArticle.category}
                  onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                />
                <TextField
                  select
                  size="small"
                  label="Publishing Status"
                  value={newArticle.status}
                  onChange={(e) =>
                    setNewArticle({ ...newArticle, status: e.target.value as PublishStatus })
                  }
                >
                  <MenuItem value="DRAFT">Draft</MenuItem>
                  <MenuItem value="PUBLISHED">Published</MenuItem>
                  <MenuItem value="SCHEDULED">Scheduled</MenuItem>
                </TextField>
              </FormGrid>
              <TextField
                required
                size="small"
                label="Short Excerpt"
                value={newArticle.excerpt}
                onChange={(e) => setNewArticle({ ...newArticle, excerpt: e.target.value })}
              />
              <TextField
                required
                multiline
                rows={4}
                size="small"
                label="Article Body (separate paragraphs with a blank line)"
                value={newArticle.bodyText}
                onChange={(e) => setNewArticle({ ...newArticle, bodyText: e.target.value })}
              />
              <div>
                <Button type="submit" variant="contained" startIcon={<FiPlus size={16} />}>
                  Save Article
                </Button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.articles.map((a) => (
                <RowCard key={a.id}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong style={{ color: tokens.colors.navy }}>{a.title}</strong>
                      <Chip label={a.category} size="small" />
                      <Chip
                        label={a.status}
                        size="small"
                        color={a.status === 'PUBLISHED' ? 'success' : 'default'}
                      />
                    </div>
                    <p style={{ fontSize: '0.85rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                      /insights/{a.slug} &bull; {a.author}
                    </p>
                  </div>
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      callAdminApi(
                        '/api/admin/articles',
                        'PATCH',
                        {
                          id: a.id,
                          status: a.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED',
                        },
                        `Updated article "${a.title}".`
                      )
                    }
                  >
                    {a.status === 'PUBLISHED' ? 'Move to Draft' : 'Publish Now'}
                  </Button>
                </RowCard>
              ))}
            </div>
          </Panel>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {tab === 5 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 14 }}>
              Client Testimonials (Permission-Gated)
            </h2>
            {isAdminOrOwner && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await callAdminApi(
                    '/api/admin/testimonials',
                    'POST',
                    { ...newTestimonial, isPlaceholder: false },
                    'Testimonial saved.'
                  );
                  if (ok) {
                    setNewTestimonial({
                      customerName: '',
                      roleCompany: '',
                      serviceContext: 'Software & Web Development',
                      quote: '',
                      permissionConfirmed: false,
                      status: 'DRAFT',
                    });
                  }
                }}
                style={{
                  padding: 20,
                  borderRadius: 12,
                  background: tokens.colors.surface,
                  marginBottom: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <strong style={{ color: tokens.colors.navy }}>Add Approved Testimonial</strong>
                <FormGrid>
                  <TextField
                    required
                    size="small"
                    label="Client Name"
                    value={newTestimonial.customerName}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, customerName: e.target.value })
                    }
                  />
                  <TextField
                    required
                    size="small"
                    label="Role & Organisation"
                    value={newTestimonial.roleCompany}
                    onChange={(e) =>
                      setNewTestimonial({ ...newTestimonial, roleCompany: e.target.value })
                    }
                  />
                </FormGrid>
                <TextField
                  required
                  multiline
                  rows={3}
                  size="small"
                  label="Client Quote"
                  value={newTestimonial.quote}
                  onChange={(e) =>
                    setNewTestimonial({ ...newTestimonial, quote: e.target.value })
                  }
                />
                <FormGrid>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={newTestimonial.permissionConfirmed}
                        onChange={(e) =>
                          setNewTestimonial({
                            ...newTestimonial,
                            permissionConfirmed: e.target.checked,
                          })
                        }
                      />
                    }
                    label="Written attribution permission confirmed by client"
                  />
                  <TextField
                    select
                    size="small"
                    label="Status"
                    value={newTestimonial.status}
                    onChange={(e) =>
                      setNewTestimonial({
                        ...newTestimonial,
                        status: e.target.value as PublishStatus,
                      })
                    }
                  >
                    <MenuItem value="DRAFT">Draft</MenuItem>
                    <MenuItem value="PUBLISHED">Publish on Website</MenuItem>
                  </TextField>
                </FormGrid>
                <div>
                  <Button type="submit" variant="contained" startIcon={<FiPlus size={16} />}>
                    Save Testimonial
                  </Button>
                </div>
              </form>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {data.testimonials.map((t) => (
                <RowCard key={t.id}>
                  <div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <strong style={{ color: tokens.colors.navy }}>{t.customerName}</strong>
                      <Chip label={t.status} size="small" />
                      <Chip
                        label={
                          t.permissionConfirmed
                            ? 'Permission Confirmed'
                            : 'Permission Pending'
                        }
                        size="small"
                        color={t.permissionConfirmed ? 'success' : 'warning'}
                      />
                    </div>
                    <p style={{ fontSize: '0.88rem', color: tokens.colors.textMuted, marginTop: 6 }}>
                      &ldquo;{t.quote}&rdquo; — {t.roleCompany}
                    </p>
                  </div>
                </RowCard>
              ))}
            </div>
          </Panel>
        )}

        {/* TAB 6: ENQUIRIES (Admin & Owner) */}
        {isAdminOrOwner && tab === 6 && (
          <Panel>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 14,
                marginBottom: 20,
              }}
            >
              <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy }}>
                Project, Contact &amp; Academy Enquiries
              </h2>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <TextField
                  size="small"
                  placeholder="Search enquiries..."
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  sx={{ width: 220 }}
                />
                {isOwner && (
                  <>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<FiDownload size={15} />}
                      href="/api/admin/enquiries?kind=contact"
                    >
                      Export Quotes CSV
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<FiDownload size={15} />}
                      href="/api/admin/enquiries?kind=course"
                    >
                      Export Academy CSV
                    </Button>
                  </>
                )}
              </div>
            </div>

            <h3 style={{ fontSize: '1.05rem', color: tokens.colors.navy, marginBottom: 12 }}>
              Contact &amp; Quote Enquiries ({filteredContactEnquiries.length})
            </h3>
            {filteredContactEnquiries.length === 0 ? (
              <Alert severity="info" sx={{ mb: 3 }}>
                No contact or quote enquiries submitted yet.
              </Alert>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
                {filteredContactEnquiries.map((enq) => (
                  <RowCard key={enq.id}>
                    <div style={{ maxWidth: 680 }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <Chip label={enq.type} size="small" color="primary" />
                        <strong style={{ color: tokens.colors.navy }}>{enq.subject}</strong>
                        <Chip label={enq.status} size="small" />
                      </div>
                      <p style={{ fontSize: '0.86rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                        {enq.name} &bull; {enq.email} &bull; {enq.phone}
                        {enq.service ? ` • ${enq.service}` : ''}
                      </p>
                      <p style={{ fontSize: '0.9rem', marginTop: 8, color: tokens.colors.textPrimary }}>
                        {enq.message}
                      </p>
                    </div>
                    <TextField
                      select
                      size="small"
                      label="Status"
                      value={enq.status}
                      onChange={(e) =>
                        callAdminApi(
                          '/api/admin/enquiries',
                          'PATCH',
                          {
                            kind: 'contact',
                            id: enq.id,
                            status: e.target.value as EnquiryStatus,
                            internalNotes: enq.internalNotes,
                          },
                          'Enquiry status updated.'
                        )
                      }
                      sx={{ width: 160 }}
                    >
                      <MenuItem value="NEW">NEW</MenuItem>
                      <MenuItem value="IN_REVIEW">IN_REVIEW</MenuItem>
                      <MenuItem value="RESPONDED">RESPONDED</MenuItem>
                      <MenuItem value="CLOSED">CLOSED</MenuItem>
                      <MenuItem value="ARCHIVED">ARCHIVED</MenuItem>
                    </TextField>
                  </RowCard>
                ))}
              </div>
            )}

            <h3 style={{ fontSize: '1.05rem', color: tokens.colors.navy, marginBottom: 12 }}>
              Tech Academy Course Registrations ({data.courseEnquiries.length})
            </h3>
            {data.courseEnquiries.length === 0 ? (
              <Alert severity="info">No Tech Academy registrations submitted yet.</Alert>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {data.courseEnquiries.map((ce) => (
                  <RowCard key={ce.id}>
                    <div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <strong style={{ color: tokens.colors.navy }}>{ce.courseTitle}</strong>
                        <Chip label={ce.preferredMode} size="small" />
                        <Chip label={ce.status} size="small" />
                      </div>
                      <p style={{ fontSize: '0.86rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                        {ce.name} &bull; {ce.email} &bull; {ce.phone} ({ce.experienceLevel})
                      </p>
                    </div>
                    <TextField
                      select
                      size="small"
                      label="Status"
                      value={ce.status}
                      onChange={(e) =>
                        callAdminApi(
                          '/api/admin/enquiries',
                          'PATCH',
                          {
                            kind: 'course',
                            id: ce.id,
                            status: e.target.value as EnquiryStatus,
                            internalNotes: ce.internalNotes,
                          },
                          'Course enquiry updated.'
                        )
                      }
                      sx={{ width: 160 }}
                    >
                      <MenuItem value="NEW">NEW</MenuItem>
                      <MenuItem value="IN_REVIEW">IN_REVIEW</MenuItem>
                      <MenuItem value="RESPONDED">RESPONDED</MenuItem>
                      <MenuItem value="CLOSED">CLOSED</MenuItem>
                    </TextField>
                  </RowCard>
                ))}
              </div>
            )}
          </Panel>
        )}

        {/* TAB 7: SITE SETTINGS (Admin & Owner) */}
        {isAdminOrOwner && tab === 7 && settingsForm && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Site Settings &amp; Contact Configuration
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                callAdminApi(
                  '/api/admin/settings',
                  'PUT',
                  settingsForm,
                  'Site settings saved.'
                );
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <FormGrid>
                <TextField
                  label="Company Name"
                  value={settingsForm.companyName}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, companyName: e.target.value })
                  }
                />
                <TextField
                  label="Tagline"
                  value={settingsForm.tagline}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, tagline: e.target.value })
                  }
                />
                <TextField
                  label="Primary Phone"
                  value={settingsForm.primaryPhone}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, primaryPhone: e.target.value })
                  }
                />
                <TextField
                  label="Secondary Phone"
                  value={settingsForm.secondaryPhone}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, secondaryPhone: e.target.value })
                  }
                />
                <TextField
                  label="Public Email"
                  value={settingsForm.email}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, email: e.target.value })
                  }
                />
                <TextField
                  label="Enquiry Notification Recipient Email"
                  value={settingsForm.notificationRecipient}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      notificationRecipient: e.target.value,
                    })
                  }
                />
              </FormGrid>
              <TextField
                label="Office Address"
                value={settingsForm.address}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, address: e.target.value })
                }
              />
              <TextField
                label="Business Hours"
                value={settingsForm.businessHours}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, businessHours: e.target.value })
                }
              />
              <FormGrid>
                <TextField
                  label="Instagram URL (optional)"
                  value={settingsForm.socials.instagram}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      socials: { ...settingsForm.socials, instagram: e.target.value },
                    })
                  }
                />
                <TextField
                  label="LinkedIn URL (optional)"
                  value={settingsForm.socials.linkedin}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      socials: { ...settingsForm.socials, linkedin: e.target.value },
                    })
                  }
                />
              </FormGrid>
              <div>
                <Button type="submit" variant="contained">
                  Save Site Settings
                </Button>
              </div>
            </form>
          </Panel>
        )}

        {/* TAB 8: USERS & ROLES (Owner Only) */}
        {isOwner && tab === 8 && (
          <Panel>
            <h2 style={{ fontSize: '1.25rem', color: tokens.colors.navy, marginBottom: 16 }}>
              Admin Users &amp; Role Management (Owner Only)
            </h2>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const ok = await callAdminApi(
                  '/api/admin/users',
                  'POST',
                  newUser,
                  'Admin user created.'
                );
                if (ok) setNewUser({ name: '', email: '', password: '', role: 'EDITOR' });
              }}
              style={{
                padding: 20,
                borderRadius: 12,
                background: tokens.colors.surface,
                marginBottom: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <strong style={{ color: tokens.colors.navy }}>Add Staff User</strong>
              <FormGrid>
                <TextField
                  required
                  size="small"
                  label="Full Name"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                />
                <TextField
                  required
                  size="small"
                  type="email"
                  label="Email"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                />
                <TextField
                  required
                  size="small"
                  type="password"
                  label="Temporary Password (min 8 chars)"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                />
                <TextField
                  select
                  size="small"
                  label="Role"
                  value={newUser.role}
                  onChange={(e) =>
                    setNewUser({ ...newUser, role: e.target.value as AdminRole })
                  }
                >
                  <MenuItem value="EDITOR">EDITOR</MenuItem>
                  <MenuItem value="ADMIN">ADMIN</MenuItem>
                  <MenuItem value="OWNER">OWNER</MenuItem>
                </TextField>
              </FormGrid>
              <div>
                <Button type="submit" variant="contained" startIcon={<FiPlus size={16} />}>
                  Create Admin User
                </Button>
              </div>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.adminUsers.map((u) => (
                <RowCard key={u.id}>
                  <div>
                    <strong style={{ color: tokens.colors.navy }}>{u.name}</strong>{' '}
                    <Chip label={u.role} size="small" color="primary" />{' '}
                    <Chip
                      label={u.active ? 'Active' : 'Disabled'}
                      size="small"
                      color={u.active ? 'success' : 'default'}
                    />
                    <p style={{ fontSize: '0.85rem', color: tokens.colors.textMuted, marginTop: 4 }}>
                      {u.email}
                    </p>
                  </div>
                  {u.id !== data.currentUser.id && (
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        callAdminApi(
                          '/api/admin/users',
                          'PATCH',
                          { id: u.id, active: !u.active },
                          `Updated account status for ${u.email}.`
                        )
                      }
                    >
                      {u.active ? 'Disable Account' : 'Enable Account'}
                    </Button>
                  )}
                </RowCard>
              ))}
            </div>
          </Panel>
        )}
      </Workspace>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={4000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        {toast ? (
          <Alert severity={toast.severity} onClose={() => setToast(null)}>
            {toast.msg}
          </Alert>
        ) : undefined}
      </Snackbar>
    </AdminShell>
  );
}
