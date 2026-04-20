import { useState } from 'react';
import { useApp, useActiveProject } from '../../context/AppContext';
import { WORKSPACES } from '../../utils/data';
import { Search, Calendar, KanbanSquare, List, X } from 'lucide-react';
import './Header.css';

export default function Header({ onSearch }) {
  const { state, dispatch } = useApp();
  const { view, activeWorkspace, activeProjectId } = state;
  const activeProject = useActiveProject();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const ws = WORKSPACES.find(w => w.id === activeWorkspace);

  const getTitle = () => {
    if (view === 'dashboard')    return 'Dashboard';
    if (view === 'globalkanban') return 'Board';
    if (view === 'calendar')     return 'Calendar';
    if (activeProject)           return activeProject.title;
    if (ws)                      return ws.label;
    return 'Projects';
  };

  const handleSearch = (e) => {
    setSearchVal(e.target.value);
    onSearch?.(e.target.value);
  };

  const clearSearch = () => {
    setSearchVal('');
    onSearch?.('');
    setSearchOpen(false);
  };

  const viewOptions = activeProjectId
    ? [
        { id: 'kanban', icon: KanbanSquare, label: 'Kanban' },
        { id: 'list',   icon: List,         label: 'List' },
      ]
    : [];

  return (
    <header className="header">
      {/* Left: title */}
      <div className="header-left">
        <div className="header-title">{getTitle()}</div>
        {activeProject && (
          <span className={`badge badge-${activeProject.workspace}`} style={{ marginLeft: 10 }}>
            {WORKSPACES.find(w => w.id === activeProject.workspace)?.label}
          </span>
        )}
      </div>

      {/* Center: search (desktop only) */}
      <div className="header-center">
        <div className="search-wrap">
          <Search size={15} className="search-icon" />
          <input
            className="search-input"
            placeholder="Search…"
            value={searchVal}
            onChange={handleSearch}
            id="global-search"
          />
        </div>
      </div>

      {/* Right: actions */}
      <div className="header-right">
        {/* Mobile search toggle */}
        <button
          className="btn btn-ghost btn-icon mobile-search-btn"
          onClick={() => setSearchOpen(o => !o)}
          id="mobile-search-toggle"
        >
          {searchOpen ? <X size={18} /> : <Search size={18} />}
        </button>

        {/* View tabs (per-project) */}
        {viewOptions.length > 0 && (
          <div className="view-tabs">
            {viewOptions.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                className={`view-tab ${view === id ? 'active' : ''}`}
                onClick={() => dispatch({ type: 'SET_VIEW', payload: id })}
                title={label}
                id={`view-tab-${id}`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        )}

        {/* Calendar toggle */}
        {!activeProjectId && view !== 'globalkanban' && (
          <button
            className={`btn btn-ghost btn-icon ${view === 'calendar' ? 'active-icon' : ''}`}
            onClick={() => dispatch({ type: 'SET_VIEW', payload: view === 'calendar' ? 'projects' : 'calendar' })}
            title="Calendar"
            id="view-calendar-btn"
          >
            <Calendar size={17} />
          </button>
        )}
      </div>

      {/* Mobile search bar (expanded) */}
      {searchOpen && (
        <div className="mobile-search-bar">
          <Search size={15} className="search-icon" />
          <input
            className="search-input"
            placeholder="Search projects & tasks…"
            value={searchVal}
            onChange={handleSearch}
            autoFocus
            id="mobile-search-input"
          />
          {searchVal && (
            <button className="btn btn-ghost btn-icon" onClick={clearSearch}>
              <X size={14} />
            </button>
          )}
        </div>
      )}
    </header>
  );
}
