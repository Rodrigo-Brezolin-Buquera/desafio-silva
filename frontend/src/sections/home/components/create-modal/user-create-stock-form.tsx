import { useToast } from '../../../../contexts/toast-context';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createOne } from '../../../../services/axios/requests.service';
import { endpoints } from '../../../../services/axios/endpoints';
import { StockSchema, type TStockSchema } from '../../../../services/zod/stock-schema';

type useCreateStockFormProps = { 
    handleCloseModal: () => void;
    refresh: () => void; 
}

export const useCreateStockForm = ({ handleCloseModal,refresh }: useCreateStockFormProps) => {
  const { success, error } = useToast();

  const methods = useForm<TStockSchema>({
    resolver: zodResolver(StockSchema),
    defaultValues: {
      commonName: '',
      scientificName: '',
      biomes: [],
      description: '',
    },
  });

  const onSubmit = methods.handleSubmit(async (data) => {
    try {
      await createOne(endpoints.catalog.create, data);
      success('Espécie criada com sucesso!');
      refresh()
      methods.reset()
      handleCloseModal();
    } catch (e) {
      console.log(e)
      error('Erro ao criar espécie');
    }
  });

  return { methods, onSubmit };
};
