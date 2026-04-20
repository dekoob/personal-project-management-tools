import { useState } from 'react';
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors, closestCorners,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { useApp } from '../../context/AppContext';
import { STATUSES, WORKSPACES } from '../../utils/data';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import { Plus } from 'lucide-react';
import './GlobalKanban.css';

export default function GlobalKanban() {
  const { state, dispatch } = useApp();
  const [filterWs, setFilterWs] = useState('all');
  const [activeTask, setActiveTask] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalStatus, setModalStatus] = useState('todo');
  const [modalProjectId, setModalProjectId] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const visibleProjects = filterWs === 'all'
    ? state.projects
    : state.projects.filter(p => p.workspace === filterWs);
  const visibleIds = new Set(visibleProjects.map(p => p.id));
  const visibleTasks = state.tasks.filter(t => visibleIds.has(t.projectId));
  const projectMap = Object.fromEntries(state.projects.map(p => [p.id, p]));

  const columns = STATUSES.map(s => ({
    ...s,
    tasks: visibleTasks.filter(t => t.status === s.id),
  }));

  const totalDone = visibleTasks.filter(t => t.status === 'done').length;

  const handleDragStart = ({ active }) => {
    setActiveTask(visibleTasks.find(t => t.id === active.id) || null);
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;
    const taskId = active.id;
    const targetCol = STATUSES.find(s => s.id === over.id);
    if (targetCol) {
      dispatch({ type: 'MOVE_TASK', payload: { taskId, status: targetCol.id } });
      return;
    }
    const overTask = visibleTasks.find(t => t.id === over.id);
    if (overTask) {
      dispatch({ type: 'MOVE_TASK', payload: { taskId, status: overTask.status } });
    }
  };

  const openModal = (status, projectId) => {
    setEditTask(null);
    setModalStatus(status);
    setModalProjectId(projectId || state.projects[0]?.id);
    setShowModal(true);
  };

  const openEdit = (task) => {
    setEditTask(task);
    setModalProjectId(task.projectId);
    setShowModal(true);
  };

  return (
    <div className="gk-page">
      {/* Header */}
      <div className="section-header">
        <div>
          <h1 className="section-title">Board</h1>
          <p className="section-subtitle">
            {totalDone}/{visibleTasks.length} tasks complete
          </p>
        </div>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => openModal('todo', null)}
          id="gk-add-btn"
        >
          <Plus size={14} /> Add Task
        </button>
      </div>

      {/* Workspace filter chips */}
      <div className="gk-filter-row">
        <button
          className={`gk-chip ${filterWs === 'all' ? 'active' : ''}`}
          onClick={() => setFilterWs('all')}
          id="gk-filter-all"
        >
          All
        </button>
        {WORKSPACES.map(ws => (
          <button
            key={ws.id}
            className={`gk-chip ${filterWs === ws.id ? 'active' : ''}`}
            onClick={() => setFilterWs(ws.id)}
            id={`gk-filter-${ws.id}`}
            style={filterWs === ws.id ? { '--chip-color': `var(--accent-${ws.accent})` } : {}}
          >
            <span className={`ws-dot ws-dot-${ws.accent}`} />
            {ws.label}
          </button>
        ))}
      </div>

      {/* Kanban columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="gk-columns">
          {columns.map(col => (
            <GKColumn
              key={col.id}
              column={col}
              projectMap={projectMap}
              onAdd={() => openModal(col.id, null)}
              onEdit={openEdit}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask && (
            <TaskCard
              task={activeTask}
              project={projectMap[activeTask.projectId]}
              dragging
            />
          )}
        </DragOverlay>
      </DndContext>

      {showModal && modalProjectId && (
        <TaskModal
          task={editTask}
          projectId={modalProjectId}
          defaultStatus={modalStatus}
          onClose={() => { setShowModal(false); setEditTask(null); }}
        />
      )}
    </div>
  );
}

function GKColumn({ column, projectMap, onAdd, onEdit }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className={`gk-col ${isOver ? 'is-over' : ''}`} data-status={column.id}>
      <div className="gk-col-header">
        <div className="gk-col-title">
          <span className={`gk-dot gk-dot-${column.id}`} />
          <span>{column.label}</span>
          <span className="col-count">{column.tasks.length}</span>
        </div>
        <button
          className="btn btn-ghost btn-icon"
          onClick={onAdd}
          id={`gk-col-add-${column.id}`}
          title={`Add task`}
        >
          <Plus size={14} />
        </button>
      </div>

      <div ref={setNodeRef} className="gk-col-body">
        <SortableContext items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {column.tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              project={projectMap[task.projectId]}
              onEdit={() => onEdit(task)}
            />
          ))}
        </SortableContext>

        {column.tasks.length === 0 && (
          <div className="gk-empty-col" onClick={onAdd}>
            <Plus size={13} /> add task
          </div>
        )}
      </div>
    </div>
  );
}
