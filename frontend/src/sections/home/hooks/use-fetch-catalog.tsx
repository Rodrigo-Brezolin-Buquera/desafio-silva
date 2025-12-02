
import {  useEffect, useCallback } from 'react';

import { useToast } from '../../../contexts/toast-context';
import { endpoints } from '../../../services/axios/endpoints';
import { getAll } from '../../../services/axios/requests.service';
import type { PageModel } from '../../../hooks/use-pagination';
import type { CatalogItem } from '../../../types/catalog';

type useFetchCatalogProps = {
  pageModel: PageModel;
  setCatalog: (data: CatalogItem[], totalItens: number) => void;
  filters?: any;
};

export const useFetchCatalog= ({
  pageModel,
  setCatalog,
  filters,
}: useFetchCatalogProps) => {
  const { warning } = useToast();

  const fetchCatalog = useCallback(async () => {
    try {
      const payload = {
        page: pageModel.page,
        limit: pageModel.pageSize,
        ...filters,
      };
      const URL = endpoints.catalog.getAll;
      const {data, totalItens} = await getAll(URL, payload);

      setCatalog(data, totalItens);
    } catch (e) {
      console.error(e);
      warning('Tente buscar novamente');
    }
  }, [
    pageModel.page,
    pageModel.pageSize,
    warning,
  ]);

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  return fetchCatalog
};
