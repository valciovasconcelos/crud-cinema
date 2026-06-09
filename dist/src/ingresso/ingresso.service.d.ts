import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { UpdateIngressoDto } from './dto/update-ingresso.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class IngressoService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createIngressoDto: CreateIngressoDto): import("@prisma/client").Prisma.Prisma__IngressoClient<{
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        sessao: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        };
    } & {
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    })[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__IngressoClient<({
        sessao: {
            id: number;
            cinemaId: number;
            horarioExibicao: Date;
            filmeId: number;
            salaId: number;
        };
    } & {
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateIngressoDto: UpdateIngressoDto): import("@prisma/client").Prisma.Prisma__IngressoClient<{
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__IngressoClient<{
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
