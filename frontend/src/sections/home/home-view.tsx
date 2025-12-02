import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { useCatalog } from './hooks/use-catalog';
import { useFetchCatalog } from './hooks/use-fetch-catalog';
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
import { usePagination } from '../../hooks/use-pagination';
import { SearchForm, useSearhForm } from './components/search-form';

export function HomeView() {
  const router = useRouter()

  const {catalog, setCatalog} = useCatalog()
  const pagination = usePagination(catalog?.totalItens);
  const form = useSearhForm({setCatalog})

  const fetchStock = useFetchCatalog({
    pageModel: pagination.model,
    filters: form.filters,
    setCatalog, 
  }) 

  const createModal = useModal()

  const URL = endpoints.catalog.delete;
  const deleteFn = useCallback((id: number) => deleteOne(URL, id), [URL]);
  const deleteModal = useModalService({ refresh: fetchStock, serviceFunction: deleteFn });

  const handleGoToEdit = (id: number) => {
    router.push(`/editar/${id}`) 
  }
  const handleIdToDelete = deleteModal.handleId

  const columnDefs = defineColumns({handleIdToDelete, handleGoToEdit})
  return (
      <Container  sx={{ backgroundColor: '#e8ece1' }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Catálogo de espécies
        </Typography>
   
        <Box display="flex" justifyContent="flex-end" alignItems="center">
          <Button variant='contained' color="primary" onClick={createModal.handleOpen}>
           Adicionar estoque
          </Button>
        </Box>

        <SearchForm 
          methods={form.methods}
          onSubmit={form.onSubmit}
        />

        <Table 
          data={catalog.data} 
          totalCount={catalog.totalItens} 
          columns={columnDefs}
          pagination={pagination}
        />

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
