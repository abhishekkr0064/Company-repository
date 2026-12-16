import crypto from 'node:crypto';
import { DemoRequestModel, JobApplicationModel, JobPostingModel, LeadModel } from '../models/Crm';
import { AnalyticsEventModel } from '../models/System';
import { AppError } from '../middleware/errorHandler';
import { sendTemplatedEmail } from '../utils/email';
import { csvCell, sanitizeText, verifyTurnstileToken } from '../utils/security';
import { saveUploadedFile } from '../utils/storage';

export const crmService = {
  async submitDemoRequest(
    input: {
      fullName: string;
      businessEmail: string;
      phone: string;
      organizationName: string;
      designation: string;
      country: string;
      state: string;
      city: string;
      productInterest: string;
      organisationSize: string;
      preferredDemoDate: string;
      preferredTime: string;
      timeZone: string;
      requirements: string;
      turnstileToken?: string;
    },
    remoteIp?: string
  ) {
    const turnstileOk = await verifyTurnstileToken(input.turnstileToken, remoteIp);
    if (!turnstileOk) {
      throw new AppError('Bot verification failed. Please retry.', 400);
    }

    const referenceId = `DEMO-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const lead = await LeadModel.create({
      referenceId,
      type: 'demo',
      source: 'website_demo_form',
      status: 'Demo Scheduled',
      priority: 'High',
      fullName: input.fullName,
      email: input.businessEmail.toLowerCase(),
      phone: input.phone,
      organizationName: input.organizationName,
      designation: input.designation,
      country: input.country,
      state: input.state,
      city: input.city,
      productInterest: input.productInterest,
      organisationSize: input.organisationSize,
      message: input.requirements,
      followUpDate: new Date(input.preferredDemoDate),
    });

    const demo = await DemoRequestModel.create({
      referenceId,
      leadId: lead._id,
      fullName: input.fullName,
      businessEmail: input.businessEmail.toLowerCase(),
      phone: input.phone,
      organizationName: input.organizationName,
      designation: input.designation,
      country: input.country,
      state: input.state,
      city: input.city,
      productInterest: input.productInterest,
      organisationSize: input.organisationSize,
      preferredDemoDate: input.preferredDemoDate,
      preferredTime: input.preferredTime,
      timeZone: input.timeZone,
      requirements: input.requirements,
      demoStatus: 'Pending',
    });

    await AnalyticsEventModel.create({
      eventType: 'demo_submit',
      path: '/book-demo',
      productSlug: input.productInterest,
    });

    await sendTemplatedEmail({
      to: input.businessEmail,
      templateKey: 'demo_confirmation',
      variables: {
        name: input.fullName,
        product: input.productInterest,
        date: `${input.preferredDemoDate} ${input.preferredTime}`,
        timeZone: input.timeZone,
        referenceId,
      },
    });

    return {
      accepted: true,
      referenceId,
      id: String(lead._id),
      demoId: String(demo._id),
      message: 'Your demo request has been scheduled and logged.',
    };
  },

  async submitContactEnquiry(
    input: {
      fullName: string;
      email: string;
      organization: string;
      topic: string;
      message: string;
      turnstileToken?: string;
    },
    remoteIp?: string
  ) {
    const turnstileOk = await verifyTurnstileToken(input.turnstileToken, remoteIp);
    if (!turnstileOk) {
      throw new AppError('Bot verification failed. Please retry.', 400);
    }

    const referenceId = `ENQ-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const lead = await LeadModel.create({
      referenceId,
      type: 'contact',
      source: 'website_contact_form',
      status: 'New',
      priority: 'Medium',
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      organizationName: input.organization,
      topic: input.topic,
      message: input.message,
    });

    await AnalyticsEventModel.create({
      eventType: 'contact_submit',
      path: '/contact',
    });

    await sendTemplatedEmail({
      to: input.email,
      templateKey: 'contact_acknowledgement',
      variables: {
        name: input.fullName,
        topic: input.topic,
        referenceId,
      },
    });

    return {
      accepted: true,
      referenceId,
      id: String(lead._id),
      message: 'Your message has been received by AVERIQO TECHNOLOGIES.',
    };
  },

  async submitSupportTicket(input: {
    fullName: string;
    email: string;
    organization: string;
    product: string;
    severity: string;
    subject: string;
    details: string;
  }) {
    const referenceId = `SUP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const lead = await LeadModel.create({
      referenceId,
      type: 'support',
      source: 'support_portal',
      status: 'New',
      priority: input.severity.toLowerCase().includes('critical') ? 'Urgent' : 'High',
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      organizationName: input.organization,
      productInterest: input.product,
      severity: input.severity,
      subject: input.subject,
      message: input.details,
    });

    return {
      accepted: true,
      referenceId,
      id: String(lead._id),
      message: 'Support ticket created.',
    };
  },

  async submitJobApplication(
    input: {
      fullName: string;
      email: string;
      phone: string;
      roleSlug: string;
      location: string;
      portfolioUrl: string;
      linkedinUrl: string;
      experienceYears: string;
      coverNote: string;
    },
    file?: { buffer: Buffer; originalname: string; mimetype: string; size: number }
  ) {
    const job = await JobPostingModel.findOne({ slug: input.roleSlug }).lean();
    let resumeFile = {
      filename: '',
      originalName: '',
      mimeType: '',
      size: 0,
      storagePath: '',
    };

    if (file) {
      const saved = await saveUploadedFile({
        buffer: file.buffer,
        originalName: file.originalname,
        mimeType: file.mimetype,
        isPrivate: true,
      });
      resumeFile = {
        filename: saved.filename,
        originalName: sanitizeText(file.originalname, 180),
        mimeType: file.mimetype,
        size: file.size,
        storagePath: saved.storageKey,
      };
    }

    const referenceId = `APP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const application = await JobApplicationModel.create({
      referenceId,
      jobSlug: input.roleSlug,
      jobTitle: job?.title || input.roleSlug,
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phone: input.phone,
      location: input.location,
      portfolioUrl: input.portfolioUrl,
      linkedinUrl: input.linkedinUrl,
      experienceYears: input.experienceYears,
      coverNote: input.coverNote,
      resumeFile,
      status: 'Applied',
    });

    await AnalyticsEventModel.create({
      eventType: 'job_apply',
      path: '/careers',
    });

    await sendTemplatedEmail({
      to: input.email,
      templateKey: 'application_received',
      variables: {
        name: input.fullName,
        role: job?.title || input.roleSlug,
        referenceId,
      },
    });

    return {
      accepted: true,
      referenceId,
      id: String(application._id),
      message: 'Your application has been submitted.',
    };
  },

  async updateDemoAdmin(id: string, body: Record<string, unknown>) {
    const existing = await DemoRequestModel.findById(id);
    if (!existing) {
      throw new AppError('Demo request not found.', 404);
    }

    const nextDate = String(body.preferredDemoDate || existing.preferredDemoDate);
    const nextTime = String(body.preferredTime || existing.preferredTime);
    const nextSpecialist = String(body.assignedSpecialist || existing.assignedSpecialist);
    const nextStatus = String(body.demoStatus || existing.demoStatus);

    if (nextStatus !== 'Cancelled' && !body.ignoreConflict) {
      const conflict = await DemoRequestModel.findOne({
        _id: { $ne: existing._id },
        assignedSpecialist: nextSpecialist,
        preferredDemoDate: nextDate,
        preferredTime: nextTime,
        demoStatus: { $in: ['Pending', 'Confirmed', 'Rescheduled'] },
      }).lean();

      if (conflict) {
        throw new AppError(
          `Schedule conflict: ${nextSpecialist} already has a demo booked on ${nextDate} at ${nextTime}.`,
          409
        );
      }
    }

    const rescheduleHistory = [...(existing.rescheduleHistory || [])];
    if (nextDate !== existing.preferredDemoDate || nextTime !== existing.preferredTime) {
      rescheduleHistory.unshift({
        fromDate: existing.preferredDemoDate,
        fromTime: existing.preferredTime,
        toDate: nextDate,
        toTime: nextTime,
        reason: sanitizeText(body.rescheduleReason || 'Rescheduled by team', 200),
        at: new Date(),
      });
    }

    const updated = await DemoRequestModel.findByIdAndUpdate(
      id,
      {
        $set: {
          preferredDemoDate: nextDate,
          preferredTime: nextTime,
          assignedSpecialist: nextSpecialist,
          meetingLink: sanitizeText(body.meetingLink ?? existing.meetingLink, 300),
          demoStatus: nextStatus,
          rescheduleHistory,
        },
      },
      { returnDocument: 'after' }
    );

    if (existing.leadId && nextStatus === 'Completed') {
      await LeadModel.findByIdAndUpdate(existing.leadId, { $set: { status: 'Demo Completed' } });
    }

    return { updated, nextStatus };
  },

  async buildLeadsExport(format: string) {
    const leads = await LeadModel.find({ isDeleted: false }).sort({ createdAt: -1 }).lean();

    if (format === 'xls' || format === 'excel') {
      const header = ['Reference', 'Name', 'Email', 'Organization', 'Product', 'Source', 'Status', 'Priority', 'Created'];
      const rowsXml = leads
        .map((l) => {
          const vals = [
            l.referenceId,
            l.fullName,
            l.email,
            l.organizationName,
            l.productInterest,
            l.source,
            l.status,
            l.priority,
            new Date(l.createdAt).toISOString(),
          ];
          return `<Row>${vals
            .map((v) => {
              const safe = String(v || '').replace(/[<>&]/g, '');
              const neutralized = /^[=+\-@\t\r]/.test(safe) ? `'${safe}` : safe;
              return `<Cell><Data ss:Type="String">${neutralized}</Data></Cell>`;
            })
            .join('')}</Row>`;
        })
        .join('');
      const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Leads"><Table><Row>${header
        .map((h) => `<Cell><Data ss:Type="String">${h}</Data></Cell>`)
        .join('')}</Row>${rowsXml}</Table></Worksheet></Workbook>`;
      return {
        contentType: 'application/vnd.ms-excel',
        disposition: 'attachment; filename="averiqo-leads.xls"',
        body: xml,
      };
    }

    const lines = [
      ['Reference', 'Name', 'Email', 'Phone', 'Organization', 'Product', 'Source', 'Status', 'Priority', 'CreatedAt']
        .map(csvCell)
        .join(','),
      ...leads.map((l) =>
        [
          l.referenceId,
          l.fullName,
          l.email,
          l.phone,
          l.organizationName,
          l.productInterest,
          l.source,
          l.status,
          l.priority,
          new Date(l.createdAt).toISOString(),
        ]
          .map(csvCell)
          .join(',')
      ),
    ];

    return {
      contentType: 'text/csv; charset=utf-8',
      disposition: 'attachment; filename="averiqo-leads.csv"',
      body: lines.join('\n'),
    };
  },
};
