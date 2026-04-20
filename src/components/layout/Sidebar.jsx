import { useApp, useProjects } from '../../context/AppContext';
import { WORKSPACES } from '../../utils/data';
import {
  LayoutDashboard, Briefcase, GraduationCap, Home,
  KanbanSquare, Settings, Square
} from 'lucide-react';
import './Sidebar.css';

const workspaceIcons = {
  personal:   Home,
  university: GraduationCap,
  work:       Briefcase,
};

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const { activeWorkspace, view } = state;

  const goTo = (ws) => dispatch({ type: 'SET_WORKSPACE', payload: ws });
  const goDashboard = () => dispatch({ type: 'GO_DASHBOARD' });
  const goBoard = () => dispatch({ type: 'SET_VIEW', payload: 'globalkanban' });

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-mark">
          <Square size={14} strokeWidth={2} />
        </div>
        <span className="brand-name">FlowBoard</span>
      </div>

      {/* Main nav */}
      <nav className="sidebar-nav">
        <button
          className={`sidebar-item ${view === 'dashboard' ? 'active' : ''}`}
          onClick={goDashboard}
          id="nav-dashboard"
        >
          <LayoutDashboard size={16} />
          <span>Dashboard</span>
        </button>
        <button
          className={`sidebar-item ${view === 'globalkanban' ? 'active' : ''}`}
          onClick={goBoard}
          id="nav-globalkanban"
        >
          <KanbanSquare size={16} />
          <span>Board</span>
        </button>
      </nav>

      {/* Workspaces */}
      <div className="sidebar-section">
        <div className="sidebar-section-label">Workspaces</div>
        {WORKSPACES.map(ws => {
          const Icon = workspaceIcons[ws.id];
          const isActive = activeWorkspace === ws.id && !['dashboard','globalkanban'].includes(view);
          return (
            <WorkspaceItem
              key={ws.id}
              ws={ws}
              Icon={Icon}
              isActive={isActive}
              onClick={() => goTo(ws.id)}
            />
          );
        })}
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="sidebar-item" id="nav-settings">
          <Settings size={15} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

function WorkspaceItem({ ws, Icon, isActive, onClick }) {
  const projects = useProjects(ws.id);
  const activeCount = projects.filter(p => p.status !== 'done').length;

  return (
    <button
      className={`sidebar-item workspace-item ${isActive ? `active ws-active-${ws.accent}` : ''}`}
      onClick={onClick}
      id={`nav-ws-${ws.id}`}
    >
      <span className={`ws-dot ws-dot-${ws.accent}`} />
      <Icon size={15} />
      <span className="flex-1">{ws.label}</span>
      {activeCount > 0 && (
        <span className="ws-count">{activeCount}</span>
      )}
    </button>
  );
}
