
const ID = () => Math.random().toString(36).slice(2, 11);
const now = new Date();
const d = (daysOffset) => {
  const date = new Date(now);
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

export const WORKSPACES = [
  { id: 'personal',    label: 'Personal',    icon: '🏠', accent: 'personal' },
  { id: 'university',  label: 'University',  icon: '🎓', accent: 'university' },
  { id: 'work',        label: 'Work',        icon: '💼', accent: 'work' },
];

export const STATUSES = [
  { id: 'todo',        label: 'To Do',       color: 'var(--color-todo)' },
  { id: 'inprogress',  label: 'In Progress', color: 'var(--color-inprogress)' },
  { id: 'done',        label: 'Done',        color: 'var(--color-done)' },
];

export const PRIORITIES = [
  { id: 'low',    label: 'Low',    color: 'var(--priority-low)' },
  { id: 'medium', label: 'Medium', color: 'var(--priority-medium)' },
  { id: 'high',   label: 'High',   color: 'var(--priority-high)' },
  { id: 'urgent', label: 'Urgent', color: 'var(--priority-urgent)' },
];

// ─── Seed Data ────────────────────────────────────────────────────
export const initialProjects = [
  {
    id: 'proj-1',
    workspace: 'personal',
    title: 'Japan Trip 2025',
    description: 'Plan a 10-day trip to Tokyo, Kyoto, and Osaka — flights, hotels, and itinerary.',
    status: 'inprogress',
    priority: 'medium',
    dueDate: d(45),
    tags: ['travel', 'planning'],
    color: '#8b6cf7',
    createdAt: d(-14),
  },
  {
    id: 'proj-2',
    workspace: 'personal',
    title: 'Portfolio Website',
    description: 'Design and build a personal portfolio site to showcase projects and skills.',
    status: 'todo',
    priority: 'high',
    dueDate: d(30),
    tags: ['dev', 'design'],
    color: '#ec4899',
    createdAt: d(-3),
  },
  {
    id: 'proj-3',
    workspace: 'university',
    title: 'SE Capstone — BookSwap App',
    description: 'Build a full-stack book exchange platform for the Software Engineering capstone.',
    status: 'inprogress',
    priority: 'urgent',
    dueDate: d(18),
    tags: ['team', 'fullstack', 'SE'],
    color: '#3b9eff',
    createdAt: d(-28),
  },
  {
    id: 'proj-4',
    workspace: 'university',
    title: 'Midterm Exam Prep — Algorithms',
    description: 'Review dynamic programming, graph algorithms, and complexity analysis.',
    status: 'done',
    priority: 'high',
    dueDate: d(-4),
    tags: ['study', 'CS'],
    color: '#a78bfa',
    createdAt: d(-21),
  },
  {
    id: 'proj-5',
    workspace: 'work',
    title: 'Product Launch — Summer Campaign',
    description: 'Coordinate marketing assets, copy, and social media schedule for Q3 product launch.',
    status: 'inprogress',
    priority: 'high',
    dueDate: d(10),
    tags: ['marketing', 'launch'],
    color: '#22d3a5',
    createdAt: d(-20),
  },
  {
    id: 'proj-6',
    workspace: 'work',
    title: 'Internal Analytics Dashboard',
    description: 'Build a Metabase-style dashboard to visualise weekly sales and support KPIs.',
    status: 'todo',
    priority: 'medium',
    dueDate: d(35),
    tags: ['data', 'frontend'],
    color: '#f59e0b',
    createdAt: d(-5),
  },
];

export const initialTasks = [
  // ── proj-1: Japan Trip
  { id: 't1',  projectId: 'proj-1', title: 'Book round-trip flights',              status: 'done',       priority: 'high',   dueDate: d(-7),  subtasks: [], tags: ['flights'] },
  { id: 't2',  projectId: 'proj-1', title: 'Reserve hotels in Tokyo & Kyoto',      status: 'inprogress', priority: 'high',   dueDate: d(5),   subtasks: [], tags: ['accommodation'] },
  { id: 't3',  projectId: 'proj-1', title: 'Plan daily itinerary',                 status: 'todo',       priority: 'medium', dueDate: d(20),  subtasks: [], tags: ['planning'] },
  { id: 't4',  projectId: 'proj-1', title: 'Get travel insurance',                 status: 'todo',       priority: 'medium', dueDate: d(25),  subtasks: [], tags: ['admin'] },
  { id: 't5',  projectId: 'proj-1', title: 'Apply for JR Pass',                    status: 'todo',       priority: 'low',    dueDate: d(30),  subtasks: [], tags: ['transport'] },

  // ── proj-2: Portfolio Website
  { id: 't6',  projectId: 'proj-2', title: 'Sketch wireframes & colour palette',   status: 'todo',       priority: 'high',   dueDate: d(7),   subtasks: [], tags: ['design'] },
  { id: 't7',  projectId: 'proj-2', title: 'Set up Next.js + Tailwind repo',       status: 'todo',       priority: 'high',   dueDate: d(10),  subtasks: [], tags: ['dev'] },
  { id: 't8',  projectId: 'proj-2', title: 'Write About & Projects sections',      status: 'todo',       priority: 'medium', dueDate: d(18),  subtasks: [], tags: ['content'] },
  { id: 't9',  projectId: 'proj-2', title: 'Deploy to Vercel with custom domain',  status: 'todo',       priority: 'low',    dueDate: d(28),  subtasks: [], tags: ['devops'] },

  // ── proj-3: SE Capstone
  { id: 't10', projectId: 'proj-3', title: 'Finalise system architecture doc',     status: 'done',       priority: 'urgent', dueDate: d(-10), subtasks: [], tags: ['docs'] },
  { id: 't11', projectId: 'proj-3', title: 'Implement user auth (JWT)',             status: 'done',       priority: 'urgent', dueDate: d(-5),  subtasks: [], tags: ['backend'] },
  { id: 't12', projectId: 'proj-3', title: 'Build book listing & search UI',       status: 'inprogress', priority: 'urgent', dueDate: d(3),   subtasks: [], tags: ['frontend'] },
  { id: 't13', projectId: 'proj-3', title: 'Write unit & integration tests',       status: 'todo',       priority: 'high',   dueDate: d(10),  subtasks: [], tags: ['testing'] },
  { id: 't14', projectId: 'proj-3', title: 'Prepare demo for final presentation',  status: 'todo',       priority: 'high',   dueDate: d(16),  subtasks: [], tags: ['demo'] },

  // ── proj-4: Midterm Prep (done)
  { id: 't15', projectId: 'proj-4', title: 'Review DP problems on LeetCode',       status: 'done',       priority: 'high',   dueDate: d(-12), subtasks: [], tags: ['study'] },
  { id: 't16', projectId: 'proj-4', title: 'Revise graph traversal (BFS/DFS)',     status: 'done',       priority: 'high',   dueDate: d(-10), subtasks: [], tags: ['study'] },
  { id: 't17', projectId: 'proj-4', title: 'Do 2 past exam papers timed',          status: 'done',       priority: 'urgent', dueDate: d(-5),  subtasks: [], tags: ['exam'] },

  // ── proj-5: Summer Campaign
  { id: 't18', projectId: 'proj-5', title: 'Write product launch copy',            status: 'done',       priority: 'high',   dueDate: d(-3),  subtasks: [], tags: ['copy'] },
  { id: 't19', projectId: 'proj-5', title: 'Design social media banner set',       status: 'inprogress', priority: 'high',   dueDate: d(2),   subtasks: [], tags: ['design'] },
  { id: 't20', projectId: 'proj-5', title: 'Schedule posts across platforms',      status: 'todo',       priority: 'medium', dueDate: d(6),   subtasks: [], tags: ['social'] },
  { id: 't21', projectId: 'proj-5', title: 'Coordinate with influencer partners',  status: 'todo',       priority: 'medium', dueDate: d(8),   subtasks: [], tags: ['outreach'] },
  { id: 't22', projectId: 'proj-5', title: 'Set up Google Ads campaign',           status: 'todo',       priority: 'high',   dueDate: d(9),   subtasks: [], tags: ['ads'] },

  // ── proj-6: Analytics Dashboard
  { id: 't23', projectId: 'proj-6', title: 'Define KPIs with stakeholders',        status: 'todo',       priority: 'high',   dueDate: d(7),   subtasks: [], tags: ['planning'] },
  { id: 't24', projectId: 'proj-6', title: 'Connect to PostgreSQL data source',    status: 'todo',       priority: 'high',   dueDate: d(14),  subtasks: [], tags: ['backend'] },
  { id: 't25', projectId: 'proj-6', title: 'Build sales & revenue charts',         status: 'todo',       priority: 'medium', dueDate: d(22),  subtasks: [], tags: ['frontend'] },
  { id: 't26', projectId: 'proj-6', title: 'Add date-range filter & export CSV',   status: 'todo',       priority: 'low',    dueDate: d(28),  subtasks: [], tags: ['frontend'] },
];


