import { SessaoService } from './sessao.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { UpdateSessaoDto } from './dto/update-sessao.dto';
export declare class SessaoController {
    private readonly sessaoService;
    constructor(sessaoService: SessaoService);
    create(createSessaoDto: CreateSessaoDto): import("@prisma/client").Prisma.Prisma__SessaoClient<{
        id: number;
        cinemaId: number;
        horarioExibicao: Date;
        filmeId: number;
        salaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        cinema: {
            nome: string;
            endereco: string;
            id: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
            poltronas: import("@prisma/client/runtime/client").JsonValue;
            cinemaId: number;
        };
        filme: {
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
        };
    } & {
        id: number;
        cinemaId: number;
        horarioExibicao: Date;
        filmeId: number;
        salaId: number;
    })[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__SessaoClient<({
        cinema: {
            nome: string;
            endereco: string;
            id: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
            poltronas: import("@prisma/client/runtime/client").JsonValue;
            cinemaId: number;
        };
        filme: {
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
        };
    } & {
        id: number;
        cinemaId: number;
        horarioExibicao: Date;
        filmeId: number;
        salaId: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateSessaoDto: UpdateSessaoDto): import("@prisma/client").Prisma.Prisma__SessaoClient<{
        id: number;
        cinemaId: number;
        horarioExibicao: Date;
        filmeId: number;
        salaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__SessaoClient<{
        id: number;
        cinemaId: number;
        horarioExibicao: Date;
        filmeId: number;
        salaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
