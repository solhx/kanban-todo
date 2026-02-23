import React, { useCallback } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import {
  Box,
  Typography,
  Button,
  Paper,
} from '@mui/material';
import {
  Add as AddIcon,
  ViewKanban as KanbanIcon,
} from '@mui/icons-material';
import Column from './Column';
import SearchBar from './SearchBar';
import TaskDialog from './TaskDialog';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import useTaskStore, { COLUMN_IDS } from '../store/useTaskStore';
import { useMoveTask } from '../hooks/useTasks';

const KanbanBoard = () => {
  const { openCreateDialog, columns } = useTaskStore();
  const moveTaskMutation = useMoveTask();

  const handleDragEnd = useCallback(
    (result) => {
      const { destination, source, draggableId } = result;

      if (!destination) return;

      if (
        destination.droppableId === source.droppableId &&
        destination.index === source.index
      ) {
        return;
      }

      const taskId = parseInt(draggableId.replace('task-', ''), 10);
      const newColumn = destination.droppableId;
      const sourceColumn = source.droppableId;

      if (newColumn !== sourceColumn) {
        moveTaskMutation.mutate({
          taskId,
          newColumn,
          sourceColumn,
        });
      }
    },
    [moveTaskMutation]
  );

  return (
    <Box className="kanban-container">
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: 3,
        }}
      >
        <Box className="kanban-header">
          <Box className="kanban-title">
            <KanbanIcon sx={{ fontSize: 32, color: 'white' }} />
            <Typography
              variant="h4"
              component="h1"
              sx={{ color: 'white', fontWeight: 700 }}
            >
              Kanban Board
            </Typography>
          </Box>
          <Box className="kanban-actions">
            <SearchBar />
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={openCreateDialog}
              sx={{
                bgcolor: 'white',
                color: '#667eea',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                },
                fontWeight: 600,
              }}
            >
              Add Task
            </Button>
          </Box>
        </Box>
      </Paper>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Box className="columns-container">
          {COLUMN_IDS.map((columnId) => (
            <Column
              key={columnId}
              columnId={columnId}
              title={columns[columnId].title}
            />
          ))}
        </Box>
      </DragDropContext>

      <TaskDialog />
      <DeleteConfirmDialog />
    </Box>
  );
};

export default KanbanBoard;