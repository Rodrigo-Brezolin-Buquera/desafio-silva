import { useCallback, useState } from "react"
import type { CatalogItem } from "../../../types/catalog"


export type CatalogState = {
    data: CatalogItem[];
    totalItens: number;
}

export const useCatalog = () => {
 const [data, setData] = useState<CatalogState>({data: [], totalItens: 0})

 const setCatalog = useCallback((data: CatalogItem[], totalItens: number) => {
    setData({
        data,
        totalItens,
    })
 }, []) 
 
 return {catalog: data, setCatalog}
}