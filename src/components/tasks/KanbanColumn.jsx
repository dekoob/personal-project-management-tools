import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import './KanbanColumn.css';

const statusIcons = {
  todo:       '○',
  inprogress: '◑',
  done:       '●',
};

export default function KanbanColumn({ column, onAddTask, onEditTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className={`kanban-col ${isOver ? 'is-over' : ''}`} data-status={column.id}>
      {/* Column Header */}
      <div className="kanban-col-header">
        <div className="kanban-col-title">
          <span className={`col-status-icon col-icon-${column.id}`}>{statusIcons[column.id]}</span>
          <span>{column.label}</span>
          <span className="col-count">{column.tasks.length}</span>
        </div>
        <button
          className="btn btn-ghost btn-icon col-add-btn"
          onClick={onAddTask}
          id={`col-add-${column.id}`}
          title={`Add task to ${column.label}`}
        >
          <Plus size={15} />
        </button>
      </div>

      {/* Drop zone */}
      <div ref={setNodeRef} className="kanban-col-body">
        <SortableContext items={column.tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {column.tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
            />
          ))}
        </SortableContext>

        {column.tasks.length === 0 && (
          <div className="col-empty" onClick={onAddTask}>
            <Plus size={14} />
            <span>Add task</span>
          </div>
        )}
      </div>
    </div>
  );
}
