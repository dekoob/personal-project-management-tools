import { format, isAfter, isBefore, parseISO, differenceInDays } from 'date-fns';

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try { return format(parseISO(dateStr), 'MMM d, yyyy'); } catch { return dateStr; }
};

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '—';
  try { return format(parseISO(dateStr), 'MMM d'); } catch { return dateStr; }
};

export const isOverdue = (dateStr) => {
  if (!dateStr) return false;
  return isBefore(parseISO(dateStr), new Date());
};

export const isDueSoon = (dateStr, days = 7) => {
  if (!dateStr) return false;
  const due = parseISO(dateStr);
  const today = new Date();
  return isAfter(due, today) && differenceInDays(due, today) <= days;
};

export const daysUntilDue = (dateStr) => {
  if (!dateStr) return null;
  return differenceInDays(parseISO(dateStr), new Date());
};

export const getWorkspaceAccent = (ws) => {
  const map = {
    personal:   'var(--accent-personal)',
    university: 'var(--accent-university)',
    work:       'var(--accent-work)',
  };
  return map[ws] || 'var(--accent-personal)';
};

export const getWorkspaceBg = (ws) => {
  const map = {
    personal:   'var(--accent-personal-bg)',
    university: 'var(--accent-university-bg)',
    work:       'var(--accent-work-bg)',
  };
  return map[ws] || 'var(--accent-personal-bg)';
};

export const getPriorityColor = (p) => {
  const map = {
    low:    'var(--priority-low)',
    medium: 'var(--priority-medium)',
    high:   'var(--priority-high)',
    urgent: 'var(--priority-urgent)',
  };
  return map[p] || 'var(--priority-low)';
};

export const getStatusColor = (s) => {
  const map = {
    todo:       'var(--color-todo)',
    inprogress: 'var(--color-inprogress)',
    done:       'var(--color-done)',
  };
  return map[s] || 'var(--color-todo)';
};

export const calcProjectProgress = (tasks) => {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100);
};

export const genId = () => crypto.randomUUID();
