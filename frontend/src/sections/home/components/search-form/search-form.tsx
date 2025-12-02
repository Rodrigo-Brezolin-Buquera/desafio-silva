import type { SubmitHandler, UseFormReturn } from 'react-hook-form';

import LoadingButton from '@mui/lab/LoadingButton';
import { Box, Grid, Paper, Button,  Typography, MenuItem } from '@mui/material';
import { Field, Form } from '../../../../components/hook-form';
import { BIOMES } from '../../../../types/catalog';

type SearchFormProps = {
  methods: UseFormReturn<any>;
  onSubmit: SubmitHandler<any>;
};

export const SearchForm = ({ methods, onSubmit }: SearchFormProps) => {

  return (
    <Paper sx={{mb: 1, mt:2}}>
      <Form methods={methods} onSubmit={onSubmit}>
        <Grid
          container
          spacing={2}
          sx={{
            p: 2,
          }}
        >
          <Grid size={2}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              ID:
            </Typography>

            <Field.Text
              name="id"
              placeholder="Digite o ID"
            />
          </Grid>
   
          <Grid size={4}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Nome comum:
            </Typography>

            <Field.Text
              name="commonName"
              placeholder="Digite o nome da espécie"
            />
          </Grid>

          <Grid size={4}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Nome Científico:
            </Typography>

            <Field.Text
              name="scientificName"
              placeholder="Digite o nome científico da espécie"
            />
          </Grid>
          <Grid size={2}>
            <Typography variant="body2" fontWeight="bold" mb={0.5}>
              Bioma:
            </Typography>

            <Field.Text
              name="biome"
              select
            >
              {BIOMES.map((biome) => (
                <MenuItem key={biome} value={biome}>
                  {biome}
                </MenuItem>
              ))}
              </Field.Text>
          </Grid>


          <Box sx={{ display: 'flex', gap: 2, width: '100%', px: 2, py: 1}}>
            <LoadingButton
              
              type="submit"
              color="primary"
              variant="contained"
              loading={methods.formState.isSubmitting}
              loadingIndicator="Buscando..."
            >
              Buscar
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
  );
};
