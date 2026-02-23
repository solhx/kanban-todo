import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  CircularProgress,
} from '@mui/material';
import useTaskStore, { COLUMN_IDS } from '../store/useTaskStore';
import { useCreateTask, useUpdateTask } from '../hooks/useTasks';

const TaskDialog = () => {
  const {
    isDialogOpen,
    closeDialog,
    dialogMode,
    selectedTask,
    columns,
  } = useTaskStore();

  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    column: 'backlog',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isDialogOpen) {
      if (dialogMode === 'edit' && selectedTask) {
        setFormData({
          title: selectedTask.title || '',
          description: selectedTask.description || '',
          column: selectedTask.column || 'backlog',
        });
      } else {
        setFormData({
          title: '',
          description: '',
          column: 'backlog',
        });
      }
      setErrors({});
    }
  }, [isDialogOpen, dialogMode, selectedTask]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (formData.description && formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      if (dialogMode === 'edit' && selectedTask) {
        await updateMutation.mutateAsync({
          id: selectedTask.id,
          ...formData,
        });
      } else {
        await createMutation.mutateAsync(formData);
      }
      closeDialog();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const isLoading = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog
      open={isDialogOpen}
      onClose={closeDialog}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ pb: 1 }}>
          {dialogMode === 'edit' ? 'Edit Task' : 'Create New Task'}
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              name="title"
              label="Title"
              value={formData.title}
              onChange={handleChange}
              error={!!errors.title}
              helperText={errors.title}
              fullWidth
              required
              autoFocus
              disabled={isLoading}
            />

            <TextField
              name="description"
              label="Description"
              value={formData.description}
              onChange={handleChange}
              error={!!errors.description}
              helperText={errors.description || `${formData.description.length}/500`}
              fullWidth
              multiline
              rows={4}
              disabled={isLoading}
            />

            <FormControl fullWidth>
              <InputLabel>Column</InputLabel>
              <Select
                name="column"
                value={formData.column}
                onChange={handleChange}
                label="Column"
                disabled={isLoading}
              >
                {COLUMN_IDS.map((colId) => (
                  <MenuItem key={colId} value={colId}>
                    {columns[colId].title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={closeDialog}
            disabled={isLoading}
            sx={{ textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={18} /> : null}
            sx={{ textTransform: 'none' }}
          >
            {isLoading ? 'Saving...' : dialogMode === 'edit' ? 'Save Changes' : 'Create Task'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TaskDialog;