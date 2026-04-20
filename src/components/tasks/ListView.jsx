import { useState } from 'react';
import { useApp, useActiveProject, useProjectTasks } from '../../context/AppContext';
import { STATUSES, PRIORITIES } from '../../utils/data';
import { formatDateShort, isOverdue, getPriorityColor, getStatusColor } from '../../utils/helpers';
import TaskModal from './TaskModal';
import { Plus, ArrowLeft, Circle, CheckCircle2, Clock, Trash2, Edit3 } from 'lucide-react';
import './ListView.css';

export default function ListView() {
  const { state, dispatch } = useApp();
  const project = useActiveProject();
  const tasks = useProjectTasks(project?.id);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  if (!project) return null;

  const filtered = tasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false;
    if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
    return true;
  });

  const groupByStatus = (status) => filtered.filter(t => t.status === status);

  const cycleStatus = (task) => {
    const order = ['todo', 'inprogress', 'done'];
    const next = order[(order.indexOf(task.status) + 1) % order.length];
    dispatch({ type: 'MOVE_TASK', payload: { taskId: task.id, status: next } });
  };

  return (
    <div className="list-view-page">
      {/* Header */}
      <div className="section-header" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-ghost btn-icon" onClick={() => dispatch({ type: 'SET_ACTIVE_PROJECT', payload: null })} id="list-back-btn">
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: project.color, flexShrink: 0 }} />
              <h1 className="section-title" style={{ marginBottom: 0 }}>{project.title}</h1>
            </div>
            <p className="section-subtitle" style={{ marginLeft: 22 }}>{filtered.length} tasks</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {/* Filters */}
          <select className="input select" style={{ width: 'auto', padding: '6px 32px 6px 12px', fontSize:'0.8rem' }} value={filterStatus} onChange={e => setFilterStatus(e.target.value)} id="list-filter-status">
            <option value="all">All Status</option>
            {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
          <select className="input select" style={{ width: 'auto', padding: '6px 32px 6px 12px', fontSize:'0.8rem' }} value={filterPriority} onChange={e => setFilterPriority(e.target.value)} id="list-filter-priority">
            <option value="all">All Priority</option>
            {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
          <button className="btn btn-primary" onClick={() => { setEditingTask(null); setShowModal(true); }} id="list-add-task-btn">
            <Plus size={16} /> Add Task
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="card list-table-wrap">
        <table className="list-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}></th>
              <th>Task</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Tags</th>
              <th style={{ width: 80 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No tasks found</td></tr>
            ) : (
              STATUSES.map(s => {
                const group = groupByStatus(s.id);
                if (!group.length) return null;
                return (
                  <>
                    <tr key={s.id + '-head'} className="list-group-row">
                      <td colSpan={7}>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <span style={{ color: getStatusColor(s.id), fontWeight:700, fontSize:'0.8rem', textTransform:'uppercase', letterSpacing:'0.06em' }}>
                            {s.label}
                          </span>
                          <span className="col-count">{group.length}</span>
                        </div>
                      </td>
                    </tr>
                    {group.map(task => (
                      <ListRow
                        key={task.id}
                        task={task}
                        onCycle={() => cycleStatus(task)}
                        onEdit={() => { setEditingTask(task); setShowModal(true); }}
                        onDelete={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}
                      />
                    ))}
                  </>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          projectId={project.id}
          defaultStatus="todo"
          onClose={() => { setShowModal(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}

function ListRow({ task, onCycle, onEdit, onDelete }) {
  const overdue = isOverdue(task.dueDate) && task.status !== 'done';
  const StatusIcon = task.status === 'done' ? CheckCircle2 : task.status === 'inprogress' ? Clock : Circle;

  return (
    <tr className={`list-row ${overdue ? 'overdue-row' : ''}`} id={`list-row-${task.id}`}>
      <td>
        <button className="status-cycle-btn" onClick={onCycle} title="Click to advance status" id={`list-status-${task.id}`}>
          <StatusIcon size={17} style={{ color: `var(--color-${task.status})` }} />
        </button>
      </td>
      <td>
        <span className={`list-task-title ${task.status === 'done' ? 'done-title' : ''}`}>{task.title}</span>
      </td>
      <td>
        <span className={`badge badge-${task.status}`}>
          {STATUSES.find(s => s.id === task.status)?.label}
        </span>
      </td>
      <td>
        <span className={`badge badge-${task.priority}`}>
          {task.priority}
        </span>
      </td>
      <td>
        {task.dueDate ? (
          <span className={`task-due ${overdue ? 'overdue-date' : ''}`} style={{ display:'flex', alignItems:'center', gap:4, fontSize:'0.82rem' }}>
            {formatDateShort(task.dueDate)}
          </span>
        ) : '—'}
      </td>
      <td>
        <div className="list-tags">
          {task.tags?.slice(0,2).map(t => <span key={t} className="tag-chip">{t}</span>)}
        </div>
      </td>
      <td>
        <div className="list-row-actions">
          <button className="task-btn" onClick={onEdit} id={`list-edit-${task.id}`}><Edit3 size={13} /></button>
          <button className="task-btn danger" onClick={onDelete} id={`list-del-${task.id}`}><Trash2 size={13} /></button>
        </div>
      </td>
    </tr>
  );
}
