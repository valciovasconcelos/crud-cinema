import { IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty()
  @IsInt()
  numero: number;

  @ApiProperty()
  @IsInt()
  capacidade: number;

  @ApiProperty()
  @IsNotEmpty()
  poltronas: any; // Aceita JSON da matriz de poltronas

  @ApiProperty()
  @IsInt()
  cinemaId: number;
}
