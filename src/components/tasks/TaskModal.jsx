import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { STATUSES, PRIORITIES } from '../../utils/data';
import { X } from 'lucide-react';

export default function TaskModal({ task, projectId, defaultStatus, onClose }) {
  const { dispatch } = useApp();
  const isEdit = !!task;

  const [form, setForm] = useState({
    title: task?.title || '',
    status: task?.status || defaultStatus || 'todo',
    priority: task?.priority || 'medium',
    dueDate: task?.dueDate || '',
    tags: task?.tags?.join(', ') || '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = {
      ...form,
      projectId,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      ...(isEdit ? { id: task.id } : {}),
    };
    dispatch({ type: isEdit ? 'UPDATE_TASK' : 'ADD_TASK', payload });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth: 480 }}>
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} id="task-modal-close"><X size={18} /></button>
        </div>
        <form className="modal-body" onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Task Title *</label>
            <input
              className="input"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              autoFocus required
              id="task-title-input"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="input select" value={form.status} onChange={e => set('status', e.target.value)} id="task-status-select">
                {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="input select" value={form.priority} onChange={e => set('priority', e.target.value)} id="task-priority-select">
                {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Due Date</label>
            <input type="date" className="input" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} id="task-due-input" />
          </div>

          <div className="form-group" style={{ marginBottom: 4 }}>
            <label className="form-label">Tags (comma-separated)</label>
            <input className="input" placeholder="e.g. frontend, urgent" value={form.tags} onChange={e => set('tags', e.target.value)} id="task-tags-input" />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} id="task-modal-cancel">Cancel</button>
            <button type="submit" className="btn btn-primary" id="task-modal-submit">
              {isEdit ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
