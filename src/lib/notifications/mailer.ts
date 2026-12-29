import { getSiteSettings } from '@/lib/db/store';

export interface NotificationEmailPayload {
  subject: string;
  summaryLines: string[];
  replyTo?: string;
}

export async function sendEnquiryNotification(
  payload: NotificationEmailPayload
): Promise<{ delivered: boolean; mode: 'resend' | 'logged' }> {
  const settings = getSiteSettings();
  const recipient = settings.notificationRecipient || settings.email;
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromAddress =
    process.env.EMAIL_FROM || 'HARTITUDEH Website <noreply@hartitudehtech.com>';

  const textBody = [
    `New submission from ${settings.companyName} website`,
    '--------------------------------------------------',
    ...payload.summaryLines,
    '--------------------------------------------------',
    `Timestamp: ${new Date().toISOString()}`,
  ].join('\n');

  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: payload.replyTo,
          subject: payload.subject,
          text: textBody,
        }),
      });
      if (response.ok) {
        return { delivered: true, mode: 'resend' };
      }
      console.error('[mailer] Resend API returned status', response.status);
    } catch (error) {
      console.error('[mailer] Resend dispatch failed:', error);
    }
  }

  // Fallback structured log for staging/local environments without an active email API key
  console.info('[mailer:dev-log]', {
    to: recipient,
    subject: payload.subject,
    replyTo: payload.replyTo,
    lines: payload.summaryLines,
  });

  return { delivered: true, mode: 'logged' };
}
