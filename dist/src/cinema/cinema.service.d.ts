import { CreateCinemaDto } from './dto/create-cinema.dto';
import { UpdateCinemaDto } from './dto/update-cinema.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class CinemaService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCinemaDto: CreateCinemaDto): import("@prisma/client").Prisma.Prisma__CinemaClient<{
        nome: string;
        endereco: string;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        salas: {
            id: number;
            numero: number;
            capacidade: number;
            poltronas: import("@prisma/client/runtime/client").JsonValue;
            cinemaId: number;
        }[];
        filmes: {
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
        }[];
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        nome: string;
        endereco: string;
        id: number;
    })[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__CinemaClient<({
        salas: {
            id: number;
            numero: number;
            capacidade: number;
            poltronas: import("@prisma/client/runtime/client").JsonValue;
            cinemaId: number;
        }[];
        filmes: {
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
        }[];
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        nome: string;
        endereco: string;
        id: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateCinemaDto: UpdateCinemaDto): import("@prisma/client").Prisma.Prisma__CinemaClient<{
        nome: string;
        endereco: string;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__CinemaClient<{
        nome: string;
        endereco: string;
        id: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
