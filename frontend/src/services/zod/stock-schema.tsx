import { z } from 'zod';

export const StockSchema = z.object({
  commonName: z.string().min(1, 'Informe o nome'),
  scientificName: z.string().min(1, 'Informe o nome científico'),
  biomes: z.array(z.string()).min(1, 'Selecione pelo menos um bioma'),
  description: z.string().optional(),
});


export type TStockSchema = z.infer<typeof StockSchema>;