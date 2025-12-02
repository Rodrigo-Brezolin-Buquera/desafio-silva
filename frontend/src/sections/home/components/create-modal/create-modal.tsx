import LoadingButton from '@mui/lab/LoadingButton';
import { Box, Grid, Paper, Button, MenuItem, Typography, Stack, Chip } from '@mui/material';
import { BIOMES } from '../../../../types/stock.type';
import { useCreateStockForm } from './user-create-stock-form';
import Modal from '../../../../components/modal/Modal';
import { Field, Form } from '../../../../components/hook-form';

type ModalCreateStockProps = {
  open: boolean;
  handleCloseModal: () => void;
  refresh: () => void; 
};

export const ModalCreateStock = ({ open, handleCloseModal, refresh }: ModalCreateStockProps) => {
  const { methods, onSubmit } = useCreateStockForm({ handleCloseModal, refresh });

  const selectedBiomes = methods.watch('biomes') ?? [];

  const handleAddBiome = (value: string) => {
    const current = methods.getValues('biomes') ?? [];
    if (!current.includes(value)) {
      methods.setValue('biomes', [...current, value]);
    }
  };

  const handleRemoveBiome = (biome: string) => {
    const current = methods.getValues('biomes') ?? [];
    methods.setValue(
      'biomes',
      current.filter(b => b !== biome)
    );
  };

  return (
    <Modal
      title="Criar Espécie"
      open={open}
      maxWidth="lg"
      isTitleCenter
      handleCloseModal={handleCloseModal}
    >
      <Paper sx={{ p: 2 }}>
        <Form methods={methods} onSubmit={onSubmit as any}>
          <Grid container spacing={2} sx={{ p: 2 }}>

            <Grid size={6}>
              <Typography variant="body2" fontWeight="bold" mb={0.5}>
                Nome Popular:
              </Typography>
              <Field.Text
                name="commonName"
                placeholder="Digite o nome popular"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid size={6}>
              <Typography variant="body2" fontWeight="bold" mb={0.5}>
                Nome Científico:
              </Typography>
              <Field.Text
                name="scientificName"
                placeholder="Digite o nome científico"
              />
            </Grid>

            <Grid size={12}>
              <Typography variant="body2" fontWeight="bold" mb={0.5}>
                Biomas:
              </Typography>

              <Field.Text
                name="biomesSelector"
                 select
                placeholder="Selecione um bioma"
                 onChange={e => handleAddBiome(e.target.value)}
              >
                {BIOMES.map(b => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </Field.Text>
              
              <Stack direction="row" gap={1} flexWrap="wrap" mt={2}>
              {selectedBiomes.map(b => (
                <Chip
                  key={b}
                  label={b}
                  onDelete={() => handleRemoveBiome(b)}
                  color='default'
                  variant="outlined"
                />
              ))}
            </Stack>
            </Grid>

            <Grid size={12}>
              <Typography variant="body2" fontWeight="bold" mb={0.5}>
                Descrição (opcional):
              </Typography>
              <Field.Text
                name="description"
                multiline
                minRows={3}
                placeholder="Descrição da espécie"
              />
            </Grid>

            <Box sx={{ display: 'flex', gap: 2, width: '100%', p: 2 }}>
              <LoadingButton
                type="submit"
                color="primary"
                variant="contained"
                loading={methods.formState.isSubmitting}
                loadingIndicator="Criando..."
              >
                Salvar
              </LoadingButton>

              <Button
                variant="contained"
                color="inherit"
                onClick={() => methods.reset()}
              >
                Limpar campos
              </Button>
            </Box>
          </Grid>
        </Form>
      </Paper>
    </Modal>
  );
};
