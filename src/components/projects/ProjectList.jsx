import { useState } from 'react';
import { useApp, useProjects } from '../../context/AppContext';
import { WORKSPACES } from '../../utils/data';
import { calcProjectProgress, formatDateShort, isOverdue, getWorkspaceAccent } from '../../utils/helpers';
import ProjectModal from './ProjectModal';
import { Plus, MoreHorizontal, Trash2, Edit3, CheckCircle2, Clock, CircleDot } from 'lucide-react';
import './ProjectList.css';

export default function ProjectList({ searchQuery = '' }) {
  const { state, dispatch } = useApp();
  const { activeWorkspace } = state;
  const projects = useProjects(activeWorkspace === 'all' ? null : activeWorkspace);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ws = WORKSPACES.find(w => w.id === state.activeWorkspace);

  return (
    <div className="project-list-page">
      <div className="section-header">
        <div>
          <h1 className="section-title">{ws ? `${ws.icon} ${ws.label}` : 'All Projects'}</h1>
          <p className="section-subtitle">{filtered.length} project{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => { setEditingProject(null); setShowModal(true); }}
          id="new-project-btn"
        >
          <Plus size={16} /> New Project
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyProjects onAdd={() => setShowModal(true)} />
      ) : (
        <div className="projects-grid">
          {filtered.map(p => (
            <ProjectCard
              key={p.id}
              project={p}
              tasks={state.tasks.filter(t => t.projectId === p.id)}
              onOpen={() => dispatch({ type: 'SET_ACTIVE_PROJECT', payload: p.id })}
              onEdit={() => { setEditingProject(p); setShowModal(true); }}
              onDelete={() => dispatch({ type: 'DELETE_PROJECT', payload: p.id })}
            />
          ))}
        </div>
      )}

      {showModal && (
        <ProjectModal
          project={editingProject}
          defaultWorkspace={state.activeWorkspace !== 'all' ? state.activeWorkspace : 'personal'}
          onClose={() => { setShowModal(false); setEditingProject(null); }}
        />
      )}
    </div>
  );
}

function ProjectCard({ project, tasks, onOpen, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = calcProjectProgress(tasks);
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const overdueCount = tasks.filter(t => t.status !== 'done' && isOverdue(t.dueDate)).length;
  const accent = getWorkspaceAccent(project.workspace);

  const statusIcon = {
    todo: <CircleDot size={13} style={{color:'var(--color-todo)'}} />,
    inprogress: <Clock size={13} style={{color:'var(--color-inprogress)'}} />,
    done: <CheckCircle2 size={13} style={{color:'var(--color-done)'}} />,
  }[project.status];

  const statusLabel = { todo:'To Do', inprogress:'In Progress', done:'Done' }[project.status];

  return (
    <div className="project-card card" style={{ '--proj-color': project.color || accent }}>
      <div className="proj-card-color-bar" />

      <div className="proj-card-body">
        {/* Header row */}
        <div className="proj-card-header">
          <span className={`badge badge-${project.workspace}`}>
            {WORKSPACES.find(w => w.id === project.workspace)?.label}
          </span>
          <div className="proj-card-actions">
            <div className="proj-priority-dot" title={project.priority}
              style={{ background: `var(--priority-${project.priority})` }} />
            <div className="proj-menu-wrap">
              <button
                className="btn btn-ghost btn-icon proj-menu-btn"
                onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
                id={`proj-menu-${project.id}`}
              >
                <MoreHorizontal size={16} />
              </button>
              {menuOpen && (
                <div className="proj-menu" onMouseLeave={() => setMenuOpen(false)}>
                  <button onClick={() => { setMenuOpen(false); onEdit(); }} id={`proj-edit-${project.id}`}>
                    <Edit3 size={14} /> Edit
                  </button>
                  <button className="danger" onClick={() => { setMenuOpen(false); onDelete(); }} id={`proj-delete-${project.id}`}>
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <button className="proj-card-title" onClick={onOpen} id={`proj-open-${project.id}`}>
          {project.title}
        </button>
        {project.description && (
          <p className="proj-card-desc">{project.description}</p>
        )}

        {/* Tags */}
        {project.tags?.length > 0 && (
          <div className="proj-tags">
            {project.tags.map(tag => (
              <span key={tag} className="tag-chip">{tag}</span>
            ))}
          </div>
        )}

        {/* Progress */}
        <div className="proj-progress-row">
          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{ width: `${progress}%`, background: project.color || accent }}
            />
          </div>
          <span className="proj-progress-label">{progress}%</span>
        </div>

        {/* Footer */}
        <div className="proj-card-footer">
          <div className="proj-status">
            {statusIcon}
            <span className={`badge badge-${project.status}`}>{statusLabel}</span>
          </div>
          <div className="proj-meta">
            <span className="proj-tasks">{doneTasks}/{tasks.length} tasks</span>
            {project.dueDate && (
              <span className={`proj-due ${isOverdue(project.dueDate) && project.status !== 'done' ? 'overdue' : ''}`}>
                {formatDateShort(project.dueDate)}
              </span>
            )}
            {overdueCount > 0 && (
              <span className="proj-overdue-badge">{overdueCount} overdue</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyProjects({ onAdd }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">📁</div>
      <div className="empty-title">No projects yet</div>
      <div className="empty-desc">Create your first project to get started.</div>
      <button className="btn btn-primary" onClick={onAdd} id="empty-add-project-btn">
        <Plus size={16} /> New Project
      </button>
    </div>
  );
}
