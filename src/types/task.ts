import React from 'react';
import { Draggable } from 'react-beautiful-dnd';

interface TaskCardProps {
  id: string;
  content: string;
  index: number;
}

const TaskCard: React.FC<TaskCardProps> = ({ id, content, index }) => {
  return (
    <Draggable draggableId={id} index={index}>
      {(provided, snapshot) => (
        <div
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          {content}
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;
