import { useState } from 'react';
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors,
  closestCorners
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, arrayMove
} from '@dnd-kit/sortable';
import { useApp, useActiveProject, useProjectTasks } from '../../context/AppContext';
import { STATUSES } from '../../utils/data';
import KanbanColumn from './KanbanColumn';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import { Plus, ArrowLeft } from 'lucide-react';
import './KanbanBoard.css';

export default function KanbanBoard() {
  const { state, dispatch } = useApp();
  const project = useActiveProject();
  const tasks = useProjectTasks(project?.id);
  const [activeTask, setActiveTask] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [defaultStatus, setDefaultStatus] = useState('todo');

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  if (!project) return null;

  const columns = STATUSES.map(s => ({
    ...s,
    tasks: tasks.filter(t => t.status === s.id),
  }));

  const handleDragStart = ({ active }) => {
    setActiveTask(tasks.find(t => t.id === active.id));
  };

  const handleDragEnd = ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const taskId = active.id;
    const overId = over.id;

    // If dropped on a column header
    const targetCol = STATUSES.find(s => s.id === overId);
    if (targetCol) {
      dispatch({ type: 'MOVE_TASK', payload: { taskId, status: targetCol.id } });
      return;
    }

    // Dropped on another task
    const overTask = tasks.find(t => t.id === overId);
    if (overTask) {
      const movedTask = tasks.find(t => t.id === taskId);
      if (movedTask.status !== overTask.status) {
        dispatch({ type: 'MOVE_TASK', payload: { taskId, status: overTask.status } });
      }
    }
  };

  const handleAddTask = (status) => {
    setEditingTask(null);
    setDefaultStatus(status);
    setShowTaskModal(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  return (
    <div className="kanban-page">
      {/* Page header */}
      <div className="section-header" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="btn btn-ghost btn-icon"
            onClick={() => dispatch({ type: 'SET_ACTIVE_PROJECT', payload: null })}
            id="kanban-back-btn"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: project.color, flexShrink: 0 }} />
              <h1 className="section-title" style={{ marginBottom: 0 }}>{project.title}</h1>
            </div>
            <p className="section-subtitle" style={{ marginLeft: 22 }}>{tasks.length} tasks</p>
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => handleAddTask('todo')}
          id="kanban-add-task-btn"
        >
          <Plus size={16} /> Add Task
        </button>
      </div>

      {/* Kanban Columns */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-columns">
          {columns.map(col => (
            <KanbanColumn
              key={col.id}
              column={col}
              onAddTask={() => handleAddTask(col.id)}
              onEditTask={handleEditTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask && <TaskCard task={activeTask} dragging />}
        </DragOverlay>
      </DndContext>

      {showTaskModal && (
        <TaskModal
          task={editingTask}
          projectId={project.id}
          defaultStatus={defaultStatus}
          onClose={() => { setShowTaskModal(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}
