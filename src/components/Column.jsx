
import React, { useEffect } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import {
  Box,
  Typography,
  Chip,
  CircularProgress,
  Button,
  Skeleton,
} from '@mui/material';
import { useInView } from 'react-intersection-observer';
import TaskCard from './TaskCard';
import { useColumnTasks } from '../hooks/useTasks';

const COLUMN_COLORS = {
  backlog: '#6b7280',
  in_progress: '#3b82f6',
  review: '#f59e0b',
  done: '#10b981',
};

const Column = ({ columnId, title }) => {
  const { ref: loadMoreRef, inView } = useInView();
  
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useColumnTasks(columnId);

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const tasks = data?.pages?.flatMap((page) => page.tasks) || [];
  const totalCount = data?.pages?.[0]?.totalCount || 0;

  const renderContent = () => {
    if (isLoading) {
      return (
        <Box>
          {[1, 2, 3].map((i) => (
            <Box key={i} className="loading-skeleton">
              <Skeleton variant="text" width="80%" height={24} />
              <Skeleton variant="text" width="100%" height={16} />
              <Skeleton variant="text" width="60%" height={16} />
            </Box>
          ))}
        </Box>
      );
    }

    if (isError) {
      return (
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <Typography color="error" variant="body2">
            Error: {error?.message || 'Failed to load tasks'}
          </Typography>
          <Button
            size="small"
            onClick={() => window.location.reload()}
            sx={{ mt: 1 }}
          >
            Retry
          </Button>
        </Box>
      );
    }

    if (tasks.length === 0) {
      return (
        <Box
          sx={{
            p: 3,
            textAlign: 'center',
            color: 'text.secondary',
            border: '2px dashed #dfe1e6',
            borderRadius: 2,
            m: 1,
          }}
        >
          <Typography variant="body2">No tasks</Typography>
        </Box>
      );
    }

    return (
      <>
        {tasks.map((task, index) => (
          <TaskCard key={task.id} task={task} index={index} />
        ))}

        {hasNextPage && (
          <Box ref={loadMoreRef} className="load-more-container">
            {isFetchingNextPage ? (
              <CircularProgress size={24} />
            ) : (
              <Button
                size="small"
                onClick={() => fetchNextPage()}
                sx={{ textTransform: 'none' }}
              >
                Load more...
              </Button>
            )}
          </Box>
        )}
      </>
    );
  };

  return (
    <Box className="column">
      <Box className="column-header">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: COLUMN_COLORS[columnId],
            }}
          />
          <Typography className="column-title">{title}</Typography>
        </Box>
        <Chip
          label={totalCount}
          size="small"
          sx={{
            bgcolor: COLUMN_COLORS[columnId],
            color: 'white',
            fontWeight: 600,
            fontSize: '12px',
            height: 22,
          }}
        />
      </Box>

      <Droppable droppableId={columnId}>
        {(provided, snapshot) => (
          <Box
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`tasks-list droppable-area ${
              snapshot.isDraggingOver ? 'dragging-over' : ''
            }`}
          >
            {renderContent()}
            {provided.placeholder}
          </Box>
        )}
      </Droppable>
    </Box>
  );
};

export default Column;