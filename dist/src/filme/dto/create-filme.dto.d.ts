import { Genero } from '@prisma/client';
export declare class CreateFilmeDto {
    titulo: string;
    sinopse: string;
    classificacao: string;
    duracao: string;
    elenco: string;
    genero: Genero;
    dataInicioExibicao: string;
    dataFinalExibicao: string;
    cinemaId: number;
}
