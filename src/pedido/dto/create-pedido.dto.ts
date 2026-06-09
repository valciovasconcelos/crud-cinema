import { IsInt, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePedidoDto {
  @ApiProperty()
  @IsInt()
  qtInteira: number;

  @ApiProperty()
  @IsInt()
  qtMeia: number;

  @ApiProperty()
  @IsNumber()
  valorTotal: number;
}
