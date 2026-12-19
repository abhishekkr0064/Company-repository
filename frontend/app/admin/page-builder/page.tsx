'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Eye, EyeOff, GripVertical, History, Plus, Save, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

const SECTION_TYPES = [
  'Hero',
  'FeaturesGrid',
  'Testimonials',
  'FAQAccordion',
  'StatsBar',
  'TextBlock',
  'CTABanner',
  'ProductCards',
  'Timeline',
  'PricingTable',
  'ContactSection',
  'MediaGallery',
  'CaseStudyHighlight',
  'Divider',
  'ComparisonTable',
  'CustomBanner',
];

interface SectionBlock {
  id: string;
  type: string;
  visible: boolean;
  data: Record<string, unknown>;
}

interface BuilderPage {
  _id: string;
  title: string;
  slug: string;
  status: string;
  sections: SectionBlock[];
  revisions?: Array<{ savedAt: string; savedBy: string; note: string; sections: SectionBlock[] }>;
}

function SortableBlock({
  section,
  selected,
  onSelect,
  onToggleVisible,
  onDelete,
}: {
  section: SectionBlock;
  selected: boolean;
  onSelect: () => void;
  onToggleVisible: () => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: section.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onSelect}
      className={`flex items-center justify-between rounded-xl border p-3 cursor-pointer ${
        selected
          ? 'border-[#635BFF] bg-[#635BFF]/10'
          : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426]'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <button type="button" {...attributes} {...listeners} className="cursor-grab text-slate-400">
          <GripVertical className="h-4 w-4" />
        </button>
        <div>
          <p className="text-xs font-semibold">{section.type}</p>
          <p className="text-[11px] text-slate-500 truncate max-w-[200px]">
            {String(section.data?.heading || section.id)}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={onToggleVisible} className="p-1 text-slate-400 hover:text-white">
          {section.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
        </button>
        <button type="button" onClick={onDelete} className="p-1 text-rose-500 hover:bg-rose-500/10 rounded">
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function PageBuilderPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const sensors = useSensors(useSensor(PointerSensor));

  const { data } = useQuery({
    queryKey: ['admin-pages'],
    queryFn: () => apiRequest<{ items: BuilderPage[] }>('/admin/pages'),
  });

  const [selectedPageId, setSelectedPageId] = useState<string>('');
  const [draftSectionsByPage, setDraftSectionsByPage] = useState<Record<string, SectionBlock[]>>({});
  const [userSelectedSectionId, setSelectedSectionId] = useState<string>('');
  const [newType, setNewType] = useState('FeaturesGrid');
  const [saving, setSaving] = useState(false);

  const activePage = data?.items.find((p) => p._id === selectedPageId) || data?.items[0];
  const activePageKey = activePage?._id || '__default__';
  const sections: SectionBlock[] =
    draftSectionsByPage[activePageKey] ?? (Array.isArray(activePage?.sections) ? activePage.sections : []);
  const selectedSectionId =
    sections.some((s) => s.id === userSelectedSectionId)
      ? userSelectedSectionId
      : sections[0]?.id || '';

  const setSections = (nextOrUpdater: SectionBlock[] | ((prev: SectionBlock[]) => SectionBlock[])) => {
    setDraftSectionsByPage((prev) => {
      const base = prev[activePageKey] ?? (Array.isArray(activePage?.sections) ? activePage.sections : []);
      const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(base) : nextOrUpdater;
      return { ...prev, [activePageKey]: next };
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIdx = sections.findIndex((s) => s.id === active.id);
      const newIdx = sections.findIndex((s) => s.id === over.id);
      setSections(arrayMove(sections, oldIdx, newIdx));
    }
  };

  const addSection = () => {
    const id = `sec-${Date.now().toString(36)}`;
    const block: SectionBlock = {
      id,
      type: newType,
      visible: true,
      data: {
        heading: `${newType} Section`,
        subheading: 'Configure content in the inspector panel.',
        body: 'Section details managed via AVERIQO Page Builder.',
      },
    };
    setSections((prev) => [...prev, block]);
    setSelectedSectionId(id);
  };

  const selectedSection = sections.find((s) => s.id === selectedSectionId);

  const updateSectionField = (key: string, val: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === selectedSectionId ? { ...s, data: { ...s.data, [key]: val } } : s))
    );
  };

  const savePage = async (publishStatus?: 'published' | 'draft') => {
    if (!activePage) return;
    setSaving(true);
    try {
      await apiRequest(`/admin/pages/${activePage._id}`, {
        method: 'PUT',
        body: {
          sections,
          status: publishStatus || activePage.status,
          revisionNote: `Page Builder save (${sections.length} sections)`,
        },
      });
      toast('Page Builder layout saved.');
      await qc.invalidateQueries({ queryKey: ['admin-pages'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Page Builder"
      description="Drag-and-drop 16 modular section blocks, configure live properties, and publish revisions."
      actions={
        <div className="flex items-center gap-2">
          <select
            value={activePage?._id || ''}
            onChange={(e) => setSelectedPageId(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
          >
            {(data?.items || []).map((p) => (
              <option key={p._id} value={p._id}>
                {p.title} (/p/{p.slug})
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={saving}
            onClick={() => void savePage('published')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" /> Save & Publish
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Section Canvas */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2">
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
              className="flex-1 rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
            >
              {SECTION_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center gap-1 rounded-lg border border-[#635BFF] px-3 py-2 text-xs font-semibold text-[#635BFF] dark:text-[#00D4FF]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Block
            </button>
          </div>

          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-2.5">
                {sections.map((sec) => (
                  <SortableBlock
                    key={sec.id}
                    section={sec}
                    selected={sec.id === selectedSectionId}
                    onSelect={() => setSelectedSectionId(sec.id)}
                    onToggleVisible={() =>
                      setSections((prev) =>
                        prev.map((s) => (s.id === sec.id ? { ...s, visible: !s.visible } : s))
                      )
                    }
                    onDelete={() => setSections((prev) => prev.filter((s) => s.id !== sec.id))}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        </div>

        {/* Right: Property Inspector + Revisions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-4">
            <h2 className="font-heading text-base font-semibold">
              {selectedSection ? `Inspect: ${selectedSection.type}` : 'Select a section block'}
            </h2>
            {selectedSection && (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium mb-1">Heading</label>
                  <input
                    value={String(selectedSection.data?.heading || '')}
                    onChange={(e) => updateSectionField('heading', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Subheading</label>
                  <input
                    value={String(selectedSection.data?.subheading || '')}
                    onChange={(e) => updateSectionField('subheading', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Body Copy</label>
                  <textarea
                    rows={4}
                    value={String(selectedSection.data?.body || '')}
                    onChange={(e) => updateSectionField('body', e.target.value)}
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">CTA Label</label>
                    <input
                      value={String(selectedSection.data?.ctaLabel || '')}
                      onChange={(e) => updateSectionField('ctaLabel', e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">CTA Link</label>
                    <input
                      value={String(selectedSection.data?.ctaHref || '')}
                      onChange={(e) => updateSectionField('ctaHref', e.target.value)}
                      className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
            <h3 className="font-heading text-sm font-semibold flex items-center gap-2">
              <History className="h-4 w-4 text-[#00D4FF]" /> Revision History
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              {(activePage?.revisions || []).slice(0, 5).map((rev, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-slate-100 dark:border-white/5 px-3 py-2"
                >
                  <div>
                    <p className="font-medium">{rev.note || 'Saved layout'}</p>
                    <p className="text-slate-500">
                      {rev.savedBy} · {new Date(rev.savedAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSections(rev.sections || []);
                      toast('Revision loaded into canvas. Click Save & Publish to apply.');
                    }}
                    className="rounded border border-slate-200 dark:border-white/15 px-2.5 py-1 hover:border-[#635BFF]"
                  >
                    Restore
                  </button>
                </div>
              ))}
              {(activePage?.revisions || []).length === 0 && (
                <p className="text-slate-500">No prior revisions saved yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
