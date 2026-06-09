import { CreateLancheComboDto } from './dto/create-lanche-combo.dto';
import { UpdateLancheComboDto } from './dto/update-lanche-combo.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class LancheComboService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createLancheComboDto: CreateLancheComboDto): import("@prisma/client").Prisma.Prisma__LancheComboClient<{
        nome: string;
        id: number;
        pedidoId: number | null;
        descricao: string;
        valorUnitario: number;
        qtUnidade: number;
        subtotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        pedido: {
            id: number;
            qtInteira: number;
            qtMeia: number;
            valorTotal: number;
        } | null;
    } & {
        nome: string;
        id: number;
        pedidoId: number | null;
        descricao: string;
        valorUnitario: number;
        qtUnidade: number;
        subtotal: number;
    })[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__LancheComboClient<({
        pedido: {
            id: number;
            qtInteira: number;
            qtMeia: number;
            valorTotal: number;
        } | null;
    } & {
        nome: string;
        id: number;
        pedidoId: number | null;
        descricao: string;
        valorUnitario: number;
        qtUnidade: number;
        subtotal: number;
    }) | null, null, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateLancheComboDto: UpdateLancheComboDto): import("@prisma/client").Prisma.Prisma__LancheComboClient<{
        nome: string;
        id: number;
        pedidoId: number | null;
        descricao: string;
        valorUnitario: number;
        qtUnidade: number;
        subtotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__LancheComboClient<{
        nome: string;
        id: number;
        pedidoId: number | null;
        descricao: string;
        valorUnitario: number;
        qtUnidade: number;
        subtotal: number;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
