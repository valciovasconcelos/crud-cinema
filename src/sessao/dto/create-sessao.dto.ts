import { IsInt, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSessaoDto {
  @ApiProperty()
  @IsDateString()
  horarioExibicao: string;

  @ApiProperty()
  @IsInt()
  filmeId: number;

  @ApiProperty()
  @IsInt()
  salaId: number;

  @ApiProperty()
  @IsInt()
  cinemaId: number;
}
