import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useApp } from '../../context/AppContext';
import { formatDateShort, isOverdue } from '../../utils/helpers';
import { Edit3, Trash2, GripVertical, Calendar } from 'lucide-react';
import './TaskCard.css';

export default function TaskCard({ task, onEdit, dragging, project }) {
  const { dispatch } = useApp();

  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.25 : 1,
  };

  const overdue = isOverdue(task.dueDate) && task.status !== 'done';
  const isDone  = task.status === 'done';

  const handleDelete = (e) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_TASK', payload: task.id });
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${dragging ? 'dragging' : ''} ${overdue ? 'task-overdue' : ''}`}
      id={`task-card-${task.id}`}
    >
      {/* Drag handle */}
      <div className="task-drag-handle" {...attributes} {...listeners}>
        <GripVertical size={13} />
      </div>

      <div className="task-card-body">
        {/* Title + actions */}
        <div className="task-title-row">
          <span className={`task-title ${isDone ? 'task-done' : ''}`}>{task.title}</span>
          <div className="task-actions">
            {onEdit && (
              <button
                className="task-btn"
                onClick={(e) => { e.stopPropagation(); onEdit(); }}
                id={`task-edit-${task.id}`}
              >
                <Edit3 size={12} />
              </button>
            )}
            <button className="task-btn danger" onClick={handleDelete} id={`task-del-${task.id}`}>
              <Trash2 size={12} />
            </button>
          </div>
        </div>

        {/* Tags */}
        {task.tags?.length > 0 && (
          <div className="task-tags">
            {task.tags.map(tag => (
              <span key={tag} className="tag-chip">{tag}</span>
            ))}
          </div>
        )}

        {/* Meta: priority + due date */}
        <div className="task-meta">
          <span className={`task-priority task-priority-${task.priority}`}>
            {task.priority}
          </span>
          {task.dueDate && (
            <span className={`task-due ${overdue ? 'task-due-overdue' : ''}`}>
              <Calendar size={10} />
              {formatDateShort(task.dueDate)}
            </span>
          )}
        </div>

        {/* Project badge — shown in GlobalKanban only */}
        {project && (
          <div className="task-project-badge">
            <span className={`ws-dot ws-dot-${project.workspace}`} />
            <span className="task-project-name">{project.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}
