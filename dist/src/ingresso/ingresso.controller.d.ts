import { IngressoService } from './ingresso.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
import { UpdateIngressoDto } from './dto/update-ingresso.dto';
export declare class IngressoController {
    private readonly ingressoService;
    constructor(ingressoService: IngressoService);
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
    findOne(id: string): import("@prisma/client").Prisma.Prisma__IngressoClient<({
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
    update(id: string, updateIngressoDto: UpdateIngressoDto): import("@prisma/client").Prisma.Prisma__IngressoClient<{
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import("@prisma/client").Prisma.Prisma__IngressoClient<{
        id: number;
        valorInteira: number;
        valorMeia: number;
        sessaoId: number;
        pedidoId: number | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
