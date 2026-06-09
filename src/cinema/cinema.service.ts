import { Injectable } from '@nestjs/common';
import { CreateCinemaDto } from './dto/create-cinema.dto';
import { UpdateCinemaDto } from './dto/update-cinema.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CinemaService {
  constructor(private prisma: PrismaService) {}

  create(createCinemaDto: CreateCinemaDto) {
    return this.prisma.cinema.create({
      data: createCinemaDto,
    });
  }

  findAll() {
    return this.prisma.cinema.findMany({
      include: { salas: true, filmes: true, sessoes: true },
    });
  }

  findOne(id: number) {
    return this.prisma.cinema.findUnique({
      where: { id },
      include: { salas: true, filmes: true, sessoes: true },
    });
  }

  update(id: number, updateCinemaDto: UpdateCinemaDto) {
    return this.prisma.cinema.update({
      where: { id },
      data: updateCinemaDto,
    });
  }

  remove(id: number) {
    return this.prisma.cinema.delete({
      where: { id },
    });
  }
}
