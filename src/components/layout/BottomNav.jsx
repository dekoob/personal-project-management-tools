import { useApp } from '../../context/AppContext';
import { LayoutDashboard, Home, GraduationCap, Briefcase, KanbanSquare } from 'lucide-react';
import './BottomNav.css';

const NAV_ITEMS = [
  {
    id: 'dashboard',
    icon: LayoutDashboard,
    label: 'Home',
    action: (d) => d({ type: 'GO_DASHBOARD' }),
    isActive: (s) => s.view === 'dashboard',
    accent: null,
  },
  {
    id: 'personal',
    icon: Home,
    label: 'Personal',
    action: (d) => d({ type: 'SET_WORKSPACE', payload: 'personal' }),
    isActive: (s) => s.activeWorkspace === 'personal' && !['dashboard','globalkanban'].includes(s.view),
    accent: 'var(--accent-personal)',
  },
  {
    id: 'university',
    icon: GraduationCap,
    label: 'Uni',
    action: (d) => d({ type: 'SET_WORKSPACE', payload: 'university' }),
    isActive: (s) => s.activeWorkspace === 'university' && !['dashboard','globalkanban'].includes(s.view),
    accent: 'var(--accent-university)',
  },
  {
    id: 'work',
    icon: Briefcase,
    label: 'Work',
    action: (d) => d({ type: 'SET_WORKSPACE', payload: 'work' }),
    isActive: (s) => s.activeWorkspace === 'work' && !['dashboard','globalkanban'].includes(s.view),
    accent: 'var(--accent-work)',
  },
  {
    id: 'kanban',
    icon: KanbanSquare,
    label: 'Board',
    action: (d) => d({ type: 'SET_VIEW', payload: 'globalkanban' }),
    isActive: (s) => s.view === 'globalkanban',
    accent: null,
  },
];

export default function BottomNav() {
  const { state, dispatch } = useApp();

  return (
    <nav className="bottom-nav" id="bottom-nav">
      {NAV_ITEMS.map(item => {
        const active = item.isActive(state);
        return (
          <button
            key={item.id}
            className={`bottom-nav-item ${active ? 'active' : ''}`}
            onClick={() => item.action(dispatch)}
            id={`bottom-nav-${item.id}`}
            style={active && item.accent ? { '--item-color': item.accent } : {}}
          >
            <item.icon size={21} strokeWidth={active ? 2.5 : 1.75} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
