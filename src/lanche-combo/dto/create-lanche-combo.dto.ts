import { IsString, IsNotEmpty, IsNumber, IsInt, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLancheComboDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiProperty()
  @IsNumber()
  valorUnitario: number;

  @ApiProperty()
  @IsInt()
  qtUnidade: number;

  @ApiProperty()
  @IsNumber()
  subtotal: number;

  @ApiProperty({ required: false })
  @IsInt()
  @IsOptional()
  pedidoId?: number;
}
