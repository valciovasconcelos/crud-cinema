import { IsNumber, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIngressoDto {
  @ApiProperty()
  @IsNumber()
  valorInteira: number;

  @ApiProperty()
  @IsNumber()
  valorMeia: number;

  @ApiProperty()
  @IsInt()
  sessaoId: number;
}
