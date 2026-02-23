// src/hooks/useTasks.js
import { useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { taskApi } from '../services/api';
import useTaskStore, { COLUMN_IDS } from '../store/useTaskStore';

const TASKS_PER_PAGE = parseInt(import.meta.env.VITE_TASKS_PER_PAGE || '5', 10);

export const useColumnTasks = (column) => {
  const searchQuery = useTaskStore((state) => state.searchQuery);

  return useInfiniteQuery({
    queryKey: ['tasks', column, searchQuery],
    queryFn: ({ pageParam = 1 }) =>
      taskApi.getTasks({
        column,
        page: pageParam,
        limit: TASKS_PER_PAGE,
        search: searchQuery,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.nextPage : undefined,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskApi.createTask,
    onSuccess: (newTask) => {
      queryClient.invalidateQueries({ queryKey: ['tasks', newTask.column] });
    },
    onError: (error) => {
      console.error('Failed to create task:', error);
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskApi.updateTask,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousData = {};
      COLUMN_IDS.forEach((col) => {
        previousData[col] = queryClient.getQueryData(['tasks', col]);
      });
      return { previousData };
    },
    onError: (err, variables, context) => {
      if (context?.previousData) {
        Object.entries(context.previousData).forEach(([col, data]) => {
          if (data) {
            queryClient.setQueryData(['tasks', col], data);
          }
        });
      }
    },
    onSettled: () => {
      COLUMN_IDS.forEach((col) => {
        queryClient.invalidateQueries({ queryKey: ['tasks', col] });
      });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: taskApi.deleteTask,
    onSuccess: () => {
      COLUMN_IDS.forEach((col) => {
        queryClient.invalidateQueries({ queryKey: ['tasks', col] });
      });
    },
    onError: (error) => {
      console.error('Failed to delete task:', error);
    },
  });
};

export const useMoveTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, newColumn }) =>
      taskApi.updateTask({ id: taskId, column: newColumn }),
    onMutate: async ({ sourceColumn, newColumn }) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const sourceData = queryClient.getQueryData(['tasks', sourceColumn]);
      const destData = queryClient.getQueryData(['tasks', newColumn]);
      return { sourceData, destData, sourceColumn, newColumn };
    },
    onError: (err, variables, context) => {
      if (context) {
        queryClient.setQueryData(['tasks', context.sourceColumn], context.sourceData);
        queryClient.setQueryData(['tasks', context.newColumn], context.destData);
      }
    },
    onSettled: (data, error, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tasks', variables.sourceColumn] });
      queryClient.invalidateQueries({ queryKey: ['tasks', variables.newColumn] });
    },
  });
};