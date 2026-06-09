import { SalaService } from './sala.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
export declare class SalaController {
    private readonly salaService;
    constructor(salaService: SalaService);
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
    findOne(id: string): import("@prisma/client").Prisma.Prisma__SalaClient<({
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
    update(id: string, updateSalaDto: UpdateSalaDto): import("@prisma/client").Prisma.Prisma__SalaClient<{
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__SalaClient<{
        id: number;
        numero: number;
        capacidade: number;
        poltronas: import("@prisma/client/runtime/client").JsonValue;
        cinemaId: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
