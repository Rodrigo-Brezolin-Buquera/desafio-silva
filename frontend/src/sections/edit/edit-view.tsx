import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { EditForm } from './components/edit-form/edit-form';
import { useFetchStockById } from './hooks/use-fetch-stock-by-id';
import { Button, Box } from '@mui/material';
import { useRouter } from '../../routes/hooks';

export function EditsView() {
  const stock = useFetchStockById();
  const router = useRouter()

  const goToHome = ()=>{
    router.push('/home')
  }

  return (
    <Container sx={{ backgroundColor: '#e8ece1' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5" fontWeight={700}>
          Editar Espécie
        </Typography>

        <Button variant="outlined" color="primary" onClick={goToHome}>
          Página inicial
        </Button>
      </Box>

      {stock ? (
        <EditForm initialData={stock} />
      ) : (
        <Typography variant="body1" fontWeight={700} mb={2}>
          Espécie não encontrada
        </Typography>
      )}
    </Container>
  );
}
