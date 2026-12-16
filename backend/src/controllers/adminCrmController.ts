import crypto from 'node:crypto';
import type { Response } from 'express';
import { DemoRequestModel, JobApplicationModel, JobPostingModel, LeadModel } from '../models/Crm';
import { analyticsService } from '../services/analyticsService';
import { crmService } from '../services/crmService';
import { createLeadSchema } from '../validations/admin';
import { sanitizeText } from '../utils/security';
import { readStoredFile } from '../utils/storage';
import { logAudit } from '../middleware/auth';
import type { AuthedRequest } from '../types';

export const adminCrmController = {
  async getDashboard(req: AuthedRequest, res: Response) {
    const range = String(req.query.range || '30d');
    const from = typeof req.query.from === 'string' ? req.query.from : undefined;
    res.json(await analyticsService.getDashboardMetrics(range, from));
  },

  async listDemos(_req: AuthedRequest, res: Response) {
    res.json({ items: await DemoRequestModel.find().sort({ createdAt: -1 }).lean() });
  },

  async updateDemo(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const { updated, nextStatus } = await crmService.updateDemoAdmin(id, req.body || {});
    await logAudit({ req, action: 'UPDATE_DEMO', module: 'demos', targetId: id, details: { nextStatus } });
    res.json(updated);
  },

  async listEnquiries(_req: AuthedRequest, res: Response) {
    const items = await LeadModel.find({
      isDeleted: false,
      type: { $in: ['contact', 'support'] },
    })
      .sort({ createdAt: -1 })
      .lean();
    res.json({ items });
  },

  async listLeads(_req: AuthedRequest, res: Response) {
    res.json({ items: await LeadModel.find({ isDeleted: false }).sort({ createdAt: -1 }).lean() });
  },

  async createLead(req: AuthedRequest, res: Response) {
    const parsed = createLeadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: 'Full name and email are required.' });
      return;
    }
    const b = parsed.data;
    const referenceId = `LEAD-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const lead = await LeadModel.create({
      referenceId,
      type: 'manual',
      source: b.source || 'manual',
      status: b.status || 'New',
      priority: b.priority || 'Medium',
      fullName: sanitizeText(b.fullName, 120),
      email: b.email.toLowerCase(),
      phone: sanitizeText(b.phone || '', 40),
      organizationName: sanitizeText(b.organizationName || '', 160),
      productInterest: sanitizeText(b.productInterest || '', 80),
      message: sanitizeText(b.message || '', 2000),
      assignedTo: sanitizeText(b.assignedTo || '', 120),
    });
    await logAudit({ req, action: 'CREATE_LEAD', module: 'leads', targetId: String(lead._id) });
    res.status(201).json(lead);
  },

  async updateLead(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await LeadModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after' });
    await logAudit({ req, action: 'UPDATE_LEAD', module: 'leads', targetId: id });
    res.json(updated);
  },

  async addLeadNote(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const note = sanitizeText(req.body?.note, 1500);
    if (!note) {
      res.status(400).json({ message: 'Note text is required.' });
      return;
    }
    const updated = await LeadModel.findByIdAndUpdate(
      id,
      {
        $push: {
          notes: {
            $each: [
              {
                authorName: req.admin!.name,
                authorEmail: req.admin!.email,
                note,
                createdAt: new Date(),
              },
            ],
            $position: 0,
          },
        },
      },
      { returnDocument: 'after' }
    );
    await logAudit({ req, action: 'ADD_LEAD_NOTE', module: 'leads', targetId: id });
    res.json(updated);
  },

  async archiveLead(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    await LeadModel.findByIdAndUpdate(id, { $set: { isDeleted: true, status: 'Archived' } });
    await logAudit({ req, action: 'ARCHIVE_LEAD', module: 'leads', targetId: id });
    res.json({ archived: true });
  },

  async exportLeads(req: AuthedRequest, res: Response) {
    const format = String(req.query.format || 'csv').toLowerCase();
    const exported = await crmService.buildLeadsExport(format);
    res.setHeader('Content-Type', exported.contentType);
    res.setHeader('Content-Disposition', exported.disposition);
    res.send(exported.body);
  },

  async listCareers(_req: AuthedRequest, res: Response) {
    res.json({ items: await JobPostingModel.find().sort({ createdAt: -1 }).lean() });
  },

  async createCareer(req: AuthedRequest, res: Response) {
    const job = await JobPostingModel.create({
      ...req.body,
      slug: String(req.body?.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
    });
    await logAudit({ req, action: 'CREATE_JOB', module: 'careers', targetId: String(job._id) });
    res.status(201).json(job);
  },

  async updateCareer(req: AuthedRequest, res: Response) {
    res.json(await JobPostingModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },

  async deleteCareer(req: AuthedRequest, res: Response) {
    await JobPostingModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listApplications(_req: AuthedRequest, res: Response) {
    res.json({ items: await JobApplicationModel.find().sort({ createdAt: -1 }).lean() });
  },

  async updateApplication(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await JobApplicationModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after' });
    await logAudit({ req, action: 'UPDATE_APPLICATION', module: 'applications', targetId: id });
    res.json(updated);
  },

  async downloadApplicationResume(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const app = await JobApplicationModel.findById(id).lean();
    if (!app || !app.resumeFile?.filename) {
      res.status(404).json({ message: 'Resume file not found.' });
      return;
    }
    try {
      const buffer = await readStoredFile(app.resumeFile.filename, true);
      res.setHeader('Content-Type', app.resumeFile.mimeType || 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${app.resumeFile.originalName || app.resumeFile.filename}"`
      );
      res.send(buffer);
    } catch {
      res.status(404).json({ message: 'Resume file unavailable on storage.' });
    }
  },
};
