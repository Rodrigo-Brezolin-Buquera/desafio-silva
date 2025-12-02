import { z } from 'zod';

export const StockSchema = z.object({
  commonName: z
    .string()
    .min(3, 'O nome comum deve ter no mínimo 3 caracteres')
    .max(100, 'O nome comum deve ter no máximo 100 caracteres'),
  scientificName: z
    .string()
    .min(3, 'O nome científico deve ter no mínimo 3 caracteres')
    .max(100, 'O nome científico deve ter no máximo 100 caracteres'),
  biomes: z
    .array(z.string())
    .min(1, 'É necessário informar pelo menos um bioma')
    .max(6, 'Não é possível informar mais de 6 biomas'),
   description: z.preprocess(
    (val) => {
      if (typeof val === 'string') {
        const trimmed = val.trim();
        return trimmed === '' ? undefined : trimmed;
      }
      return val;
    },
    z
    .string()
    .min(3, 'A descrição deve ter no mínimo 3 caracteres')
    .max(500, 'A descrição deve ter no máximo 500 caracteres')
    .optional()
  ),
});

export type TStockSchema = z.infer<typeof StockSchema>;