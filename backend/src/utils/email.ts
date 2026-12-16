import nodemailer from 'nodemailer';
import { EmailTemplateModel, SiteSettingsModel } from '../models/System';

function renderTemplate(template: string, variables: Record<string, string>): string {
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key: string) => variables[key] ?? '');
}

export async function sendTemplatedEmail(params: {
  to: string;
  templateKey: string;
  variables: Record<string, string>;
}): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  try {
    const [settings, template] = await Promise.all([
      SiteSettingsModel.findOne({ key: 'default' }).lean(),
      EmailTemplateModel.findOne({ key: params.templateKey, isActive: true }).lean(),
    ]);

    const host = settings?.smtp?.host?.trim() || process.env.SMTP_HOST?.trim();
    const port = Number(settings?.smtp?.port || process.env.SMTP_PORT || 587);
    const user = settings?.smtp?.user?.trim() || process.env.SMTP_USER?.trim();
    const pass = settings?.smtp?.pass?.trim() || process.env.SMTP_PASS?.trim();
    const from =
      settings?.smtp?.from?.trim() ||
      process.env.SMTP_FROM?.trim() ||
      'AVERIQO TECHNOLOGIES <noreply@averiqo.com>';

    if (!host || !user || !pass) {
      return { sent: false, skipped: true };
    }

    const subject = template
      ? renderTemplate(template.subject, params.variables)
      : `AVERIQO TECHNOLOGIES — Notification`;
    const html = template
      ? renderTemplate(template.htmlBody, params.variables)
      : `<p>Hello ${params.variables.name || 'there'},</p><p>${params.variables.message || 'Thank you for reaching out to AVERIQO TECHNOLOGIES.'}</p>`;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: Boolean(settings?.smtp?.secure) || port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to: params.to,
      subject,
      html,
    });

    return { sent: true };
  } catch (err) {
    return { sent: false, error: err instanceof Error ? err.message : 'SMTP delivery error' };
  }
}
