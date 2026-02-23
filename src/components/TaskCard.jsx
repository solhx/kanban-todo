import React, { memo } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
} from '@mui/icons-material';
import useTaskStore from '../store/useTaskStore';

const TaskCard = memo(({ task, index }) => {
  const { openEditDialog, openDeleteDialog, searchQuery } = useTaskStore();

  const highlightText = (text, query) => {
    if (!query || !text) return text;

    const parts = text.split(new RegExp(`(${query})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={i} className="highlight">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <Draggable draggableId={`task-${task.id}`} index={index}>
      {(provided, snapshot) => (
        <Box
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`task-card ${snapshot.isDragging ? 'dragging' : ''}`}
          sx={{
            bgcolor: snapshot.isDragging ? '#e3f2fd' : 'white',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Box
              {...provided.dragHandleProps}
              sx={{
                mr: 1,
                color: 'text.disabled',
                cursor: 'grab',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <DragIcon fontSize="small" />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography className="task-title">
                {highlightText(task.title, searchQuery)}
              </Typography>
              {task.description && (
                <Typography className="task-description">
                  {highlightText(task.description, searchQuery)}
                </Typography>
              )}
            </Box>
          </Box>

          <Box className="task-actions">
            <Tooltip title="Edit">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  openEditDialog(task);
                }}
                sx={{ color: 'primary.main' }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  openDeleteDialog(task);
                }}
                sx={{ color: 'error.main' }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      )}
    </Draggable>
  );
});

TaskCard.displayName = 'TaskCard';

export default TaskCard;