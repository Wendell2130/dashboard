import { RiskType } from "./risk.type";

export interface ProductModel {
    id: number,
    nome: string,
    tipo: string,
    rentabilidade: number,
    risco: RiskType,
}
