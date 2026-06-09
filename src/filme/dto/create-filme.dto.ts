import { IsString, IsNotEmpty, IsDateString, IsEnum, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Genero } from '@prisma/client';

export class CreateFilmeDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  sinopse: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  classificacao: string;

  @ApiProperty()
  @IsDateString()
  duracao: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  elenco: string;

  @ApiProperty({ enum: Genero })
  @IsEnum(Genero)
  genero: Genero;

  @ApiProperty()
  @IsDateString()
  dataInicioExibicao: string;

  @ApiProperty()
  @IsDateString()
  dataFinalExibicao: string;

  @ApiProperty()
  @IsInt()
  cinemaId: number;
}
