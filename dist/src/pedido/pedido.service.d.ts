import { CreatePedidoDto } from './dto/create-pedido.dto';
import { UpdatePedidoDto } from './dto/update-pedido.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class PedidoService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createPedidoDto: CreatePedidoDto): import("@prisma/client").Prisma.Prisma__PedidoClient<{
        id: number;
        qtInteira: number;
        qtMeia: number;
        valorTotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        ingressos: {
            id: number;
            valorInteira: number;
            valorMeia: number;
            sessaoId: number;
            pedidoId: number | null;
        }[];
        lancheCombos: {
            nome: string;
            id: number;
            pedidoId: number | null;
            descricao: string;
            valorUnitario: number;
            qtUnidade: number;
            subtotal: number;
        }[];
    } & {
        id: number;
        qtInteira: number;
        qtMeia: number;
        valorTotal: number;
    })[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__PedidoClient<({
        ingressos: {
            id: number;
            valorInteira: number;
            valorMeia: number;
            sessaoId: number;
            pedidoId: number | null;
        }[];
        lancheCombos: {
            nome: string;
            id: number;
            pedidoId: number | null;
            descricao: string;
            valorUnitario: number;
            qtUnidade: number;
            subtotal: number;
        }[];
    } & {
        id: number;
        qtInteira: number;
        qtMeia: number;
        valorTotal: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updatePedidoDto: UpdatePedidoDto): import("@prisma/client").Prisma.Prisma__PedidoClient<{
        id: number;
        qtInteira: number;
        qtMeia: number;
        valorTotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__PedidoClient<{
        id: number;
        qtInteira: number;
        qtMeia: number;
        valorTotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
