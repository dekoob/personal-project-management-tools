import { useApp } from '../../context/AppContext';
import { WORKSPACES } from '../../utils/data';
import { calcProjectProgress, isOverdue, isDueSoon, formatDateShort } from '../../utils/helpers';
import StatCard from './StatCard';
import ProgressRing from './ProgressRing';
import { TrendingUp, AlertCircle, Clock, CheckCircle2, Folder, ChevronRight, Zap } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  const { state, dispatch } = useApp();
  const { projects, tasks } = state;

  const totalProjects = projects.length;
  const activeProjects = projects.filter(p => p.status === 'inprogress').length;
  const completedProjects = projects.filter(p => p.status === 'done').length;
  const overdueTasks = tasks.filter(t => t.status !== 'done' && isOverdue(t.dueDate));
  const dueSoonTasks = tasks.filter(t => t.status !== 'done' && isDueSoon(t.dueDate, 5));
  const doneTasks = tasks.filter(t => t.status === 'done').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const workspaceStats = WORKSPACES.map(ws => {
    const wProjects = projects.filter(p => p.workspace === ws.id);
    const wTasks = tasks.filter(t => wProjects.some(p => p.id === t.projectId));
    const wDone = wTasks.filter(t => t.status === 'done').length;
    return {
      ...ws,
      projectCount: wProjects.length,
      taskCount: wTasks.length,
      progress: wTasks.length ? Math.round((wDone / wTasks.length) * 100) : 0,
    };
  });

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <div className="dashboard">
      {/* Page Header */}
      <div className="section-header">
        <div>
          <h1 className="section-title">Dashboard</h1>
          <p className="section-subtitle">Welcome back — here's your project overview</p>
        </div>
      </div>

      {/* Stat Cards Row */}
      <div className="stat-cards-grid">
        <StatCard
          label="Total Projects"
          value={totalProjects}
          icon={Folder}
          iconColor="var(--accent-personal)"
          iconBg="var(--accent-personal-bg)"
          trend={`${activeProjects} active`}
        />
        <StatCard
          label="Task Completion"
          value={`${completionRate}%`}
          icon={TrendingUp}
          iconColor="var(--accent-work)"
          iconBg="var(--accent-work-bg)"
          trend={`${doneTasks}/${totalTasks} tasks done`}
        />
        <StatCard
          label="Overdue Tasks"
          value={overdueTasks.length}
          icon={AlertCircle}
          iconColor="var(--priority-urgent)"
          iconBg="rgba(239,68,68,0.1)"
          trend={overdueTasks.length > 0 ? 'Needs attention' : 'All on track!'}
          alert={overdueTasks.length > 0}
        />
        <StatCard
          label="Due This Week"
          value={dueSoonTasks.length}
          icon={Clock}
          iconColor="var(--color-inprogress)"
          iconBg="rgba(245,158,11,0.1)"
          trend="upcoming deadlines"
        />
      </div>

      {/* Workspace Overview */}
      <div className="dashboard-grid">
        <div className="dashboard-col-main">
          <div className="card dash-card">
            <div className="dash-card-header">
              <h2 className="dash-card-title">Workspace Overview</h2>
            </div>
            <div className="workspace-overview-list">
              {workspaceStats.map(ws => (
                <WorkspaceRow
                  key={ws.id}
                  ws={ws}
                  onClick={() => dispatch({ type: 'SET_WORKSPACE', payload: ws.id })}
                />
              ))}
            </div>
          </div>

          {/* Recent Projects */}
          <div className="card dash-card">
            <div className="dash-card-header">
              <h2 className="dash-card-title">Recent Projects</h2>
              <button className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: 'SET_VIEW', payload: 'projects' })}>
                View all <ChevronRight size={14} />
              </button>
            </div>
            <div className="recent-projects-list">
              {recentProjects.map(p => {
                const pTasks = tasks.filter(t => t.projectId === p.id);
                const prog = calcProjectProgress(pTasks);
                return (
                  <RecentProjectRow
                    key={p.id}
                    project={p}
                    progress={prog}
                    taskCount={pTasks.length}
                    onClick={() => dispatch({ type: 'SET_ACTIVE_PROJECT', payload: p.id })}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col */}
        <div className="dashboard-col-side">
          {/* Overdue */}
          {overdueTasks.length > 0 && (
            <div className="card dash-card alert-card">
              <div className="dash-card-header">
                <h2 className="dash-card-title alert-title">
                  <AlertCircle size={16} /> Overdue Tasks
                </h2>
              </div>
              <div className="alert-list">
                {overdueTasks.slice(0, 5).map(t => {
                  const proj = projects.find(p => p.id === t.projectId);
                  return (
                    <div key={t.id} className="alert-item">
                      <span className={`ws-dot ws-dot-${proj?.workspace || 'personal'}`} style={{flexShrink:0,width:7,height:7,borderRadius:'50%',background:'var(--accent-'+proj?.workspace+')'}} />
                      <span className="alert-item-title">{t.title}</span>
                      <span className="alert-item-date">{formatDateShort(t.dueDate)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Due Soon */}
          {dueSoonTasks.length > 0 && (
            <div className="card dash-card">
              <div className="dash-card-header">
                <h2 className="dash-card-title">
                  <Zap size={16} style={{color:'var(--color-inprogress)'}} /> Due Soon
                </h2>
              </div>
              <div className="alert-list">
                {dueSoonTasks.slice(0, 5).map(t => {
                  const proj = projects.find(p => p.id === t.projectId);
                  return (
                    <div key={t.id} className="alert-item">
                      <span style={{width:7,height:7,borderRadius:'50%',background:proj ? 'var(--accent-'+proj.workspace+')' : 'var(--text-muted)',flexShrink:0}} />
                      <span className="alert-item-title">{t.title}</span>
                      <span className="alert-item-date">{formatDateShort(t.dueDate)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Progress Rings */}
          <div className="card dash-card">
            <div className="dash-card-header">
              <h2 className="dash-card-title">Completion</h2>
            </div>
            <div className="rings-row">
              {workspaceStats.map(ws => (
                <div key={ws.id} className="ring-item">
                  <ProgressRing progress={ws.progress} accent={ws.accent} size={72} />
                  <div className="ring-label">{ws.label}</div>
                  <div className="ring-sub">{ws.progress}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkspaceRow({ ws, onClick }) {
  const progressColor = {
    personal: 'var(--accent-personal)',
    university: 'var(--accent-university)',
    work: 'var(--accent-work)',
  }[ws.id];

  return (
    <button className="ws-overview-row" onClick={onClick} id={`dash-ws-${ws.id}`}>
      <div className={`ws-overview-icon ws-icon-${ws.accent}`}>
        <span>{ws.icon}</span>
      </div>
      <div className="ws-overview-info">
        <div className="ws-overview-name">{ws.label}</div>
        <div className="ws-overview-meta">{ws.projectCount} projects · {ws.taskCount} tasks</div>
        <div className="progress-bar-wrap" style={{ marginTop: 6, width: '100%' }}>
          <div
            className="progress-bar-fill"
            style={{ width: `${ws.progress}%`, background: progressColor }}
          />
        </div>
      </div>
      <div className="ws-overview-progress">{ws.progress}%</div>
      <ChevronRight size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
    </button>
  );
}

function RecentProjectRow({ project, progress, taskCount, onClick }) {
  return (
    <button className="recent-proj-row" onClick={onClick} id={`dash-proj-${project.id}`}>
      <div className="recent-proj-dot" style={{ background: project.color }} />
      <div className="recent-proj-info min-w-0">
        <div className="recent-proj-title truncate">{project.title}</div>
        <div className="recent-proj-meta">
          <span className={`badge badge-${project.workspace}`}>{project.workspace}</span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{taskCount} tasks</span>
        </div>
      </div>
      <div className="recent-proj-prog">
        <div className="recent-proj-perc">{progress}%</div>
      </div>
    </button>
  );
}
