import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class SalaService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createSalaDto: CreateSalaDto): import("@prisma/client").Prisma.Prisma__SalaClient<{
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        cinema: {
            nome: string;
            endereco: string;
            id: number;
        };
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    })[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__SalaClient<({
        cinema: {
            nome: string;
            endereco: string;
            id: number;
        };
        sessoes: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        }[];
    } & {
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateSalaDto: UpdateSalaDto): import("@prisma/client").Prisma.Prisma__SalaClient<{
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__SalaClient<{
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
