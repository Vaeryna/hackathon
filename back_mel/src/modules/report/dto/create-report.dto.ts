import { ERating, ESeverity } from '@common/enums';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsString } from 'class-validator';

export class CreateReportDto {
  @ApiProperty({ example: 'Conditions générales de vente...' })
  @IsString()
  cgv!: string;
}

export class ClauseResponseDto {
  @ApiProperty({
    type: String,
    description: 'Clause type',
    example: 'personal_data',
    required: true,
  })
  type!: string;

  @ApiProperty({
    type: String,
    description: 'Clause content',
    example: 'Texte de la clause...',
    required: true,
  })
  content!: string;

  @ApiProperty({
    enum: ESeverity,
    enumName: 'ESeverity',
    description: 'Clause severity level',
    example: ESeverity.HIGH,
    required: true,
  })
  severity!: ESeverity;

  @ApiProperty({
    type: Number,
    description: 'Score impact of the clause',
    example: -15,
    required: true,
  })
  score_impact!: number;
}

export class AnalysisResultResponseDto {
  @ApiProperty({
    type: String,
    description: 'Analyzed website',
    example: 'exemple.com',
    required: true,
  })
  site!: string;

  @ApiProperty({
    type: Date,
    description: 'Date of analysis',
    example: '2026-03-23T10:30:00Z',
    required: true,
  })
  analyzed_at!: Date;

  @ApiProperty({
    type: () => ClauseResponseDto,
    isArray: true,
    description: 'List of detected clauses',
    required: true,
  })
  @Type(() => ClauseResponseDto)
  clauses!: ClauseResponseDto[];

  @ApiProperty({
    type: Number,
    description: 'Global privacy score',
    example: 62,
    required: true,
  })
  global_score!: number;

  @ApiProperty({
    enum: ERating,
    enumName: 'ERating',
    description: 'Rating based on global score',
    example: ERating.ORANGE,
    required: true,
  })
  rating!: ERating;
}
