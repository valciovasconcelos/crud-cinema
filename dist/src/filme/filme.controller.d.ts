import { FilmeService } from './filme.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { UpdateFilmeDto } from './dto/update-filme.dto';
export declare class FilmeController {
    private readonly filmeService;
    constructor(filmeService: FilmeService);
    create(createFilmeDto: CreateFilmeDto): import("@prisma/client").Prisma.Prisma__FilmeClient<{
        id: number;
        cinemaId: number;
        titulo: string;
        sinopse: string;
        classificacao: string;
        duracao: Date;
        elenco: string;
        genero: import("@prisma/client").$Enums.Genero;
        dataInicioExibicao: Date;
        dataFinalExibicao: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        id: number;
        cinemaId: number;
        titulo: string;
        sinopse: string;
        classificacao: string;
        duracao: Date;
        elenco: string;
        genero: import("@prisma/client").$Enums.Genero;
        dataInicioExibicao: Date;
        dataFinalExibicao: Date;
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__FilmeClient<({
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        id: number;
        cinemaId: number;
        titulo: string;
        sinopse: string;
        classificacao: string;
        duracao: Date;
        elenco: string;
        genero: import("@prisma/client").$Enums.Genero;
        dataInicioExibicao: Date;
        dataFinalExibicao: Date;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateFilmeDto: UpdateFilmeDto): import("@prisma/client").Prisma.Prisma__FilmeClient<{
        id: number;
        cinemaId: number;
        titulo: string;
        sinopse: string;
        classificacao: string;
        duracao: Date;
        elenco: string;
        genero: import("@prisma/client").$Enums.Genero;
        dataInicioExibicao: Date;
        dataFinalExibicao: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__FilmeClient<{
        id: number;
        cinemaId: number;
        titulo: string;
        sinopse: string;
        classificacao: string;
        duracao: Date;
        elenco: string;
        genero: import("@prisma/client").$Enums.Genero;
        dataInicioExibicao: Date;
        dataFinalExibicao: Date;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
