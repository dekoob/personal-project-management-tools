import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WORKSPACES } from '../../utils/data';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, isSameDay, isSameMonth, parseISO, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CalendarView.css';

export default function CalendarView() {
  const { state } = useApp();
  const { tasks, projects, activeWorkspace } = state;
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Filter tasks by workspace if needed
  const visibleProjects = activeWorkspace === 'all'
    ? projects
    : projects.filter(p => p.workspace === activeWorkspace);
  const visibleProjectIds = new Set(visibleProjects.map(p => p.id));

  const tasksWithDates = tasks.filter(t => t.dueDate && visibleProjectIds.has(t.projectId));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const getTasksForDay = (day) =>
    tasksWithDates.filter(t => isSameDay(parseISO(t.dueDate), day));

  return (
    <div className="calendar-page">
      <div className="section-header">
        <div>
          <h1 className="section-title">Calendar</h1>
          <p className="section-subtitle">{format(currentMonth, 'MMMM yyyy')}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} id="cal-prev">
            <ChevronLeft size={18} />
          </button>
          <button className="btn btn-secondary" onClick={() => setCurrentMonth(new Date())} id="cal-today">Today</button>
          <button className="btn btn-secondary btn-icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} id="cal-next">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="card calendar-wrap">
        {/* Weekday headers */}
        <div className="cal-grid">
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
            <div key={d} className="cal-weekday">{d}</div>
          ))}
        </div>

        {/* Days grid */}
        <div className="cal-grid cal-days-grid">
          {days.map(day => {
            const dayTasks = getTasksForDay(day);
            const isToday = isSameDay(day, new Date());
            const isCurrentMonth = isSameMonth(day, currentMonth);

            return (
              <div
                key={day.toISOString()}
                className={`cal-day ${isToday ? 'cal-today' : ''} ${!isCurrentMonth ? 'cal-other-month' : ''}`}
                id={`cal-day-${format(day, 'yyyy-MM-dd')}`}
              >
                <div className="cal-day-num">{format(day, 'd')}</div>
                <div className="cal-day-tasks">
                  {dayTasks.slice(0, 3).map(t => {
                    const proj = projects.find(p => p.id === t.projectId);
                    const ws = proj?.workspace || 'personal';
                    return (
                      <div
                        key={t.id}
                        className={`cal-task-pill cal-pill-${ws} ${t.status === 'done' ? 'cal-pill-done' : ''}`}
                        title={`${t.title} — ${proj?.title}`}
                      >
                        {t.title}
                      </div>
                    );
                  })}
                  {dayTasks.length > 3 && (
                    <div className="cal-more">+{dayTasks.length - 3} more</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Workspace legend */}
      <div className="cal-legend">
        {WORKSPACES.map(ws => (
          <div key={ws.id} className="cal-legend-item">
            <span className={`cal-legend-dot cal-legend-${ws.accent}`} />
            <span>{ws.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
