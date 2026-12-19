'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface PartnershipEnquiryRow {
  _id: string;
  referenceId: string;
  fullName: string;
  organization: string;
  businessEmail: string;
  partnershipType: string;
  country?: string;
  status: string;
  assignedEmployee?: string;
  internalNotes?: string;
  followUpDate?: string;
}

export default function AdminPartnershipEnquiriesPage() {
  return (
    <CrudTableManager<PartnershipEnquiryRow>
      title="Partnership Enquiries"
      description="Review incoming partner applications, assign owners, record internal follow-up notes, and update pipeline status."
      endpoint="/admin/partnership-enquiries"
      queryKey="admin-partnership-enquiries"
      allowCreate={false}
      searchKeys={['referenceId', 'fullName', 'organization', 'businessEmail', 'partnershipType']}
      statusFilterKey="status"
      statusFilterOptions={[
        { label: 'New', value: 'New' },
        { label: 'Under Review', value: 'Under Review' },
        { label: 'Contacted', value: 'Contacted' },
        { label: 'Meeting Scheduled', value: 'Meeting Scheduled' },
        { label: 'Approved', value: 'Approved' },
        { label: 'Rejected', value: 'Rejected' },
        { label: 'Closed', value: 'Closed' },
      ]}
      emptyMessage="No partnership enquiries submitted yet."
      columns={[
        {
          key: 'referenceId',
          label: 'Reference',
          render: (r) => <span className="font-tech text-[11px]">{r.referenceId}</span>,
        },
        {
          key: 'organization',
          label: 'Applicant',
          render: (r) => (
            <div>
              <p className="font-medium">{r.organization}</p>
              <p className="text-[11px] text-slate-500">
                {r.fullName} · {r.businessEmail}
              </p>
            </div>
          ),
        },
        { key: 'partnershipType', label: 'Type' },
        { key: 'country', label: 'Country' },
        {
          key: 'status',
          label: 'Status',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium">
              {r.status}
            </span>
          ),
        },
      ]}
      fields={[
        {
          key: 'status',
          label: 'Pipeline Status',
          type: 'select',
          options: [
            { label: 'New', value: 'New' },
            { label: 'Under Review', value: 'Under Review' },
            { label: 'Contacted', value: 'Contacted' },
            { label: 'Meeting Scheduled', value: 'Meeting Scheduled' },
            { label: 'Approved', value: 'Approved' },
            { label: 'Rejected', value: 'Rejected' },
            { label: 'Closed', value: 'Closed' },
          ],
        },
        { key: 'assignedEmployee', label: 'Assigned Owner', type: 'text' },
        { key: 'followUpDate', label: 'Follow-Up Date', type: 'date' },
        { key: 'internalNotes', label: 'Internal Notes', type: 'textarea' },
      ]}
    />
  );
}
