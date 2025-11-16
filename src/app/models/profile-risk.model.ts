import { ProfileType } from "./profile.type";


export interface ProfileRiskModel {
    clientId: number,
    perfil: ProfileType,
    descricao: string,
    pontuacao: number
}
