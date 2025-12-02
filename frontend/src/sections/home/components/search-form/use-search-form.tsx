import type { SubmitHandler } from 'react-hook-form';

import { useForm } from 'react-hook-form';



import { cleanFilters } from '../../../../utils/clean-filters';
import { endpoints } from '../../../../services/axios/endpoints';
import { getAll } from '../../../../services/axios/requests.service';
import { useToast } from '../../../../contexts/toast-context';
import type { CatalogItem } from '../../../../types/catalog';
import { useState } from 'react';

type useSearhFormProps = {
  setCatalog: (data: CatalogItem[], totalItens: number) => void;
};

export const useSearhForm = ({setCatalog}: useSearhFormProps) => {
  const { info, error } = useToast();
  const [appliedFilters, setAppliedFilters] = useState({});

  const methods = useForm({
    defaultValues: {
      id: '',
      commonName: '',
      scientificName: '',
      biome: '',
    },
  });

  const onSubmit: SubmitHandler<any> = async (data) => {
    const defaultValues = cleanFilters(data)

    setAppliedFilters(defaultValues);
    try {
      const payload = {
        page: 1,
        limit: 10,
        ...defaultValues,
      };

      const URL = endpoints.catalog.getAll;
      const {data, totalItens} = await getAll(URL, payload);

      setCatalog(data, totalItens);

      if(totalItens === 0) {
        info('Nenhum item encontrado')
      }
    } catch (e) {
      setCatalog([], 0);
      console.log(e);
      error('Erro ao buscar pelos filtros')
    }
  };

  const refresh = () => {
    onSubmit(methods.getValues());
  };

  const filters =  cleanFilters(methods.getValues()); 

  return { methods, filters: appliedFilters, onSubmit, refresh};
};
