import LoadingButton from '@mui/lab/LoadingButton';
import { Box, Paper, Button, MenuItem, Typography, Stack, Chip } from '@mui/material';
import { Field  } from '../../../../components/hook-form';
import { Form } from '../../../../components/hook-form/form-provider';
import { Grid } from "@mui/material";

import type { Biome, StockData } from '../../../../types/stock.type';
import { useEditStockForm } from './use-edit-stock-form';

const BIOMES: Biome[] = [
  'Amazônia',
  'Cerrado',
  'Mata Atlântica',
  'Caatinga',
  'Pampa',
  'Pantanal',
];

type StockEditPageProps = {
  initialData: StockData;
};

export const EditForm = ({ initialData }: StockEditPageProps) => {
  const { methods, onSubmit } = useEditStockForm({
    initialData,
  });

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
    <Paper sx={{ p: 3, width: '100%', mx: 'auto' }}>
      <Form methods={methods as any} onSubmit={onSubmit}>
        <Grid container spacing={2}>
          <Grid size={2}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              ID:
            </Typography>
            <Field.Text
              name="id"
              disabled
            />
          </Grid>

          <Grid size={5}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Nome Comum:
            </Typography>
            <Field.Text
              name="commonName"
              placeholder="Digite o nome comum"
            />
          </Grid>

          <Grid size={5}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Nome Científico:
            </Typography>
            <Field.Text
              name="scientificName"
              placeholder="Digite o nome científico"
            />
          </Grid>

          <Grid size={4}>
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

          <Grid size={8}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Descrição:
            </Typography>

            <Field.Text
              name="description"
              multiline
              minRows={4}
              placeholder="Digite a descrição"
            />
          </Grid>

          <Box sx={{ display: 'flex', gap: 2, width: '100%', p: 2 }}>
            <LoadingButton
              type="submit"
              color="primary"
              variant="contained"
              loading={methods.formState.isSubmitting}
              loadingIndicator="Salvando..."
              sx={{ mt: 2 }}
            >
              Salvar
            </LoadingButton>

            <Button
              variant="contained"
              color="inherit"
              onClick={() => methods.reset(initialData)}
              sx={{ mt: 2 }}
            >
              Limpar
            </Button>
          </Box>
        </Grid>
      </Form>
    </Paper>
  );
};
