import { createContext, useContext, useReducer, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { initialProjects, initialTasks } from '../utils/data';
import { genId } from '../utils/helpers';

const AppContext = createContext(null);

// ─── State Shape ──────────────────────────────────────────
// { projects: [], tasks: [], activeWorkspace: 'all', activeProjectId: null, view: 'dashboard' }

function reducer(state, action) {
  switch (action.type) {
    // NAVIGATION
    case 'SET_WORKSPACE':
      return { ...state, activeWorkspace: action.payload, activeProjectId: null, view: 'projects' };
    case 'SET_VIEW':
      return { ...state, view: action.payload };
    case 'SET_ACTIVE_PROJECT':
      return { ...state, activeProjectId: action.payload, view: action.payload ? 'kanban' : 'projects' };
    case 'GO_DASHBOARD':
      return { ...state, view: 'dashboard', activeProjectId: null };

    // PROJECTS
    case 'ADD_PROJECT': {
      const p = { ...action.payload, id: genId(), createdAt: new Date().toISOString().split('T')[0] };
      return { ...state, projects: [...state.projects, p] };
    }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => p.id === action.payload.id ? { ...p, ...action.payload } : p),
      };
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter(p => p.id !== action.payload),
        tasks: state.tasks.filter(t => t.projectId !== action.payload),
        activeProjectId: state.activeProjectId === action.payload ? null : state.activeProjectId,
        view: state.activeProjectId === action.payload ? 'projects' : state.view,
      };

    // TASKS
    case 'ADD_TASK': {
      const t = { ...action.payload, id: genId(), subtasks: [] };
      return { ...state, tasks: [...state.tasks, t] };
    }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
    case 'MOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.taskId ? { ...t, status: action.payload.status } : t
        ),
      };
    case 'REORDER_TASKS':
      return { ...state, tasks: action.payload };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [savedProjects, setSavedProjects] = useLocalStorage('pmtool_projects', initialProjects);
  const [savedTasks, setSavedTasks] = useLocalStorage('pmtool_tasks', initialTasks);

  const [state, dispatch] = useReducer(reducer, {
    projects: savedProjects,
    tasks: savedTasks,
    activeWorkspace: 'all',
    activeProjectId: null,
    view: 'dashboard',
  });

  // Sync to localStorage whenever projects or tasks change
  useEffect(() => { setSavedProjects(state.projects); }, [state.projects]);
  useEffect(() => { setSavedTasks(state.tasks); }, [state.tasks]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// ─── Selectors ────────────────────────────────────────────
export function useProjects(workspace) {
  const { state } = useApp();
  if (!workspace || workspace === 'all') return state.projects;
  return state.projects.filter(p => p.workspace === workspace);
}

export function useProjectTasks(projectId) {
  const { state } = useApp();
  return state.tasks.filter(t => t.projectId === projectId);
}

export function useActiveProject() {
  const { state } = useApp();
  return state.projects.find(p => p.id === state.activeProjectId) || null;
}
