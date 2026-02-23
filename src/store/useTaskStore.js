// src/store/useTaskStore.js
import { create } from 'zustand';

const COLUMNS = ['backlog', 'in_progress', 'review', 'done'];

const useTaskStore = create((set, get) => ({
  searchQuery: '',
  selectedTask: null,
  isDialogOpen: false,
  isDeleteDialogOpen: false,
  taskToDelete: null,
  dialogMode: 'create',

  columns: COLUMNS.reduce((acc, col) => {
    acc[col] = {
      id: col,
      title: col.split('_').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' '),
    };
    return acc;
  }, {}),

  setSearchQuery: (query) => set({ searchQuery: query }),

  openCreateDialog: () => set({
    isDialogOpen: true,
    dialogMode: 'create',
    selectedTask: null,
  }),

  openEditDialog: (task) => set({
    isDialogOpen: true,
    dialogMode: 'edit',
    selectedTask: task,
  }),

  closeDialog: () => set({
    isDialogOpen: false,
    selectedTask: null,
  }),

  openDeleteDialog: (task) => set({
    isDeleteDialogOpen: true,
    taskToDelete: task,
  }),

  closeDeleteDialog: () => set({
    isDeleteDialogOpen: false,
    taskToDelete: null,
  }),

  getColumnInfo: (columnId) => get().columns[columnId],
}));

export const COLUMN_IDS = COLUMNS;
export default useTaskStore;