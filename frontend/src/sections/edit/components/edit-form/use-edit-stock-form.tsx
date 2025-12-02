import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '../../../../contexts/toast-context';
import { endpoints } from '../../../../services/axios/endpoints';
import { updateOne } from '../../../../services/axios/requests.service';
import type { CatalogItem } from '../../../../types/catalog';
import { useParams } from 'react-router-dom';
import { StockSchema } from '../../../../services/zod/stock-schema';


type Props = {
  initialData: CatalogItem;
};

export const useEditStockForm = ({ initialData }: Props) => {
  const { error, success } = useToast();
  const params = useParams()

  const methods = useForm({
    resolver: zodResolver(StockSchema),
    defaultValues: initialData,
  });

  const onSubmit: SubmitHandler<CatalogItem> = async values => {
    try {
      const URL = endpoints.catalog.update;
      await updateOne(URL, params.id!, values);
      success('Espécie atualizada com sucesso');
    } catch (e: any) {
      console.log(e);
      error(e.message);
    }
  };

  return { methods, onSubmit };
};
