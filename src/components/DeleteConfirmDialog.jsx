
import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { Warning as WarningIcon } from '@mui/icons-material';
import useTaskStore from '../store/useTaskStore';
import { useDeleteTask } from '../hooks/useTasks';

const DeleteConfirmDialog = () => {
  const { isDeleteDialogOpen, closeDeleteDialog, taskToDelete } = useTaskStore();
  const deleteMutation = useDeleteTask();

  const handleDelete = async () => {
    if (!taskToDelete) return;

    try {
      await deleteMutation.mutateAsync(taskToDelete.id);
      closeDeleteDialog();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <Dialog
      open={isDeleteDialogOpen}
      onClose={closeDeleteDialog}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <WarningIcon color="warning" />
        Delete Task
      </DialogTitle>

      <DialogContent>
        <Typography>
          Are you sure you want to delete "
          <strong>{taskToDelete?.title}</strong>"? This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={closeDeleteDialog}
          disabled={deleteMutation.isPending}
          sx={{ textTransform: 'none' }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          disabled={deleteMutation.isPending}
          startIcon={deleteMutation.isPending ? <CircularProgress size={18} /> : null}
          sx={{ textTransform: 'none' }}
        >
          {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmDialog;