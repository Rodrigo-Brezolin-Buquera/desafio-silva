import type { ColDef, ICellRendererParams } from "ag-grid-community";
import type { StockData } from "../../../types/stock.type";
import { Box, IconButton } from "@mui/material";
import { Iconify } from "../../../components/iconify";

export type DefineColumnsProps = {
  handleGoToEdit: (id: number) => void;
  handleIdToDelete: (id: number) => void;
};

export const defineColumns = ({
  handleGoToEdit,
  handleIdToDelete,
}: DefineColumnsProps): ColDef<StockData>[] => {

  return [
    {
      field: "id",
      headerName: "ID",
      width: 90,
    },
    {
      field: "commonName",
      headerName: "Nome comum",
      flex: 1,
    },
    {
      field: "scientificName",
      headerName: "Nome científico",
      flex: 1,
    },
    {
      headerName: "Biomas",
      colId: "biomes",
      valueGetter: (params) => {
        const biomes = params.data?.biomes;
        return Array.isArray(biomes) ? biomes.join(", ") : "";
      },
      wrapText: true,
      autoHeight: true,
      flex: 1,
    },
    {
      field: "description",
      headerName: "Descrição",
      flex: 2,
    },
    {
      headerName: "Ações",
      colId: "actions",
      width: 80,
      cellRenderer: (p: ICellRendererParams<StockData>) => (
        <Box sx={{ display: "flex", gap: 0.5, mt: "4.5px" }}>
          <IconButton
            size="small"
            onClick={() => handleGoToEdit(p.data!.id)}
            title="Detalhes"
            sx={{ "&:hover svg": { color: "#1976D2" } }}
          >
            <Iconify icon="mdi:pencil-outline" width={20} />
          </IconButton>

          <IconButton
            size="small"
            onClick={() => handleIdToDelete(p.data!.id)}
            title="Excluir"
            sx={{ "&:hover svg": { color: "#F44336" } }}
          >
            <Iconify icon="material-symbols:delete-outline" width={20} />
          </IconButton>
        </Box>
      ),
    },
  ];
};
