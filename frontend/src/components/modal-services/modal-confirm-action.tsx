import LoadingButton from '@mui/lab/LoadingButton';
import { Box, Grid, Button, Typography } from '@mui/material';

import Modal from '../modal/Modal';

type ModalConfirmActionProps = {
  openModal: boolean;
  handleCloseModal: () => void;
  handleAction: () => Promise<void>;
  isLoading: boolean;
  title: string;
  text: string;
};

export const ModalConfirmAction = ({
  openModal,
  handleCloseModal,
  handleAction,
  isLoading,
  title,
  text,
}: ModalConfirmActionProps) => (
  <Modal
    open={openModal}
    handleCloseModal={handleCloseModal}
    title={title}
    maxWidth="xs"
    isTitleCenter
  >
    <Grid
      container
      spacing={2}
      sx={{
        p: 2,
      }}
    >
      <Grid
        sx={{
          display: 'flex',
          width: '100%',
          marginBottom: 2,
          padding: 2,
        }}
      >
        <Typography variant="subtitle1" sx={{ py: 2 }}>
          {text}
        </Typography>
      </Grid>

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          width: '100%',
          justifyContent: 'end',
        }}
      >
        <Button variant="contained" color="error" onClick={handleCloseModal}>
          Cancelar
        </Button>
        <LoadingButton
          loading={isLoading}
          variant="contained"
          color="primary"
          onClick={handleAction}
        >
          Confirmar
        </LoadingButton>
      </Box>
    </Grid>
  </Modal>
);
