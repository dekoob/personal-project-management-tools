import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WORKSPACES, STATUSES, PRIORITIES } from '../../utils/data';
import { X } from 'lucide-react';

const PROJECT_COLORS = [
  '#8b6cf7', '#3b9eff', '#22d3a5', '#f59e0b',
  '#ef4444', '#ec4899', '#10b981', '#f97316',
];

export default function ProjectModal({ project, defaultWorkspace, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!project;

  const [form, setForm] = useState({
    title: project?.title || '',
    description: project?.description || '',
    workspace: project?.workspace || defaultWorkspace || 'personal',
    status: project?.status || 'todo',
    priority: project?.priority || 'medium',
    dueDate: project?.dueDate || '',
    tags: project?.tags?.join(', ') || '',
    color: project?.color || PROJECT_COLORS[0],
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = {
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      ...(isEdit ? { id: project.id } : {}),
    };
    dispatch({ type: isEdit ? 'UPDATE_PROJECT' : 'ADD_PROJECT', payload });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Project' : 'New Project'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} id="project-modal-close">
            <X size={18} />
          </button>
        </div>

        <form className="modal-body" onSubmit={handleSubmit}>
          {/* Title */}
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Project Title *</label>
            <input
              className="input"
              placeholder="e.g. Thesis Research"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              autoFocus
              required
              id="proj-title-input"
            />
          </div>

          {/* Description */}
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Description</label>
            <textarea
              className="input"
              placeholder="What is this project about?"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              id="proj-desc-input"
            />
          </div>

          {/* Workspace + Status row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Workspace</label>
              <select className="input select" value={form.workspace} onChange={e => set('workspace', e.target.value)} id="proj-workspace-select">
                {WORKSPACES.map(w => <option key={w.id} value={w.id}>{w.icon} {w.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="input select" value={form.status} onChange={e => set('status', e.target.value)} id="proj-status-select">
                {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>

          {/* Priority + Due Date row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="input select" value={form.priority} onChange={e => set('priority', e.target.value)} id="proj-priority-select">
                {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input type="date" className="input" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} id="proj-due-input" />
            </div>
          </div>

          {/* Tags */}
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Tags (comma-separated)</label>
            <input className="input" placeholder="e.g. AI, research, team" value={form.tags} onChange={e => set('tags', e.target.value)} id="proj-tags-input" />
          </div>

          {/* Color */}
          <div className="form-group" style={{ marginBottom: 4 }}>
            <label className="form-label">Color Label</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {PROJECT_COLORS.map(c => (
                <button
                  key={c}
                  type="button"
                  style={{
                    width: 26, height: 26, borderRadius: '50%', background: c,
                    border: form.color === c ? '3px solid #fff' : '3px solid transparent',
                    outline: form.color === c ? `2px solid ${c}` : 'none',
                    cursor: 'pointer',
                    transition: 'transform 0.15s',
                  }}
                  onClick={() => set('color', c)}
                  id={`proj-color-${c.replace('#','')}`}
                />
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} id="proj-modal-cancel">Cancel</button>
            <button type="submit" className="btn btn-primary" id="proj-modal-submit">
              {isEdit ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
