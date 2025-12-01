import { useState } from "react"
import type { StockData } from "../../../types/stock.type"


export const useStock = () => {
 const [stock, setStock] = useState<StockData[]>([])


 return {stock, setStock}
}