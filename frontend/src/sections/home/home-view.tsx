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

export function HomeView() {
  const {stock, setStock} = useStock()
  const fetchStock = useFetchStock({setStock}) 
  const router = useRouter()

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

        <Table data={stock} columns={columnDefs}/>

        <ModalConfirmAction
        {...deleteModal.modalProps}
        title="Deletar item"
        text="Gostaria de excluir o item do estoque?"
        />
      </Container>
  );
}
