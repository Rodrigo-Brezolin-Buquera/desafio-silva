import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useStock } from './hooks/use-stock';
import { useFetchStock } from './hooks/use-fetch-stock';
import { Table } from '../../components/table';
import { defineColumns } from './helpers/table-columns';
import { ModalConfirmAction, useModalService } from '../../components/modal-services';
import { endpoints } from '../../services/axios/endpoints';
import { useCallback } from 'react';
import { deleteOne } from '../../services/axios/requests.service';
import { useRouter } from '../../routes/hooks';
import { ModalCreateStock } from './components/create-modal/create-modal';
import { useModal } from '../../hooks/use-modal';
import { Box, Button } from '@mui/material';

export function HomeView() {
  const {stock, setStock} = useStock()
  const fetchStock = useFetchStock({setStock}) 
  const router = useRouter()

  const createModal = useModal()

  const URL = endpoints.stock.delete;
  const deleteFn = useCallback((id: number) => deleteOne(URL, id), [URL]);
  const deleteModal = useModalService({ refresh: fetchStock, serviceFunction: deleteFn });

  const handleGoToEdit = (id: number) => {
    router.push(`/editar/${id}`) 
  }
  const handleIdToDelete = deleteModal.handleId

  const columnDefs = defineColumns({handleIdToDelete, handleGoToEdit})
  return (
      <Container>
        <Typography variant="h3" sx={{ mb: 2 }}>
        Estoque de mudas
        </Typography>
   
        <Box display="flex" justifyContent="flex-end" alignItems="center">
       
          <Button variant='contained' color="primary" onClick={createModal.handleOpen}>
           Adicionar estoque
          </Button>
        </Box>

        <Table data={stock} columns={columnDefs}/>

        <ModalCreateStock 
          open={createModal.openModal} 
          handleCloseModal={createModal.handleClose}
          refresh={fetchStock}
        />

        <ModalConfirmAction
        {...deleteModal.modalProps}
        title="Deletar item"
        text="Gostaria de excluir o item do estoque?"
        />
      </Container>
  );
}
