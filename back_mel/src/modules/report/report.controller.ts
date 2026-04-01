import { AuthenticatedUser } from '@modules/auth/auth.types';
import { JwtAuthGuard } from '@modules/auth/jwt-auth.guard';
import { AnalysisResultResponseDto } from '@modules/report/dto/create-report.dto';
import { ReportService } from '@modules/report/report.service';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('reports')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  @Post('text')
  @ApiOperation({ summary: 'Analyze CGV from text and save report' })
  @ApiBody({ schema: { type: 'string' } })
  @ApiResponse({ status: 201, type: AnalysisResultResponseDto })
  async createReportFromText(
    @Body() cgv: string,
    @Request() req: { user: AuthenticatedUser },
  ): Promise<AnalysisResultResponseDto> {
    return this.reportService.createReport(cgv, req.user.id);
  }

  @Post('pdf')
  @ApiOperation({ summary: 'Analyze CGV from PDF and save report' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: { file: { type: 'string', format: 'binary' } },
    },
  })
  @ApiResponse({ status: 201, type: AnalysisResultResponseDto })
  @UseInterceptors(FileInterceptor('file'))
  async createReportFromPdf(
    @UploadedFile() file: Express.Multer.File,
    @Request() req: { user: AuthenticatedUser },
  ): Promise<AnalysisResultResponseDto> {
    return this.reportService.createReportFromPdf(file.buffer, req.user.id);
  }

  @Get()
  @ApiOperation({ summary: 'Get all reports for current user' })
  @ApiResponse({ status: 200, type: [AnalysisResultResponseDto] })
  async getReports(
    @Request() req: { user: AuthenticatedUser },
  ): Promise<AnalysisResultResponseDto[]> {
    return this.reportService.getReports(req.user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a report by id' })
  @ApiResponse({ status: 200, type: AnalysisResultResponseDto })
  async getReport(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { user: AuthenticatedUser },
  ): Promise<AnalysisResultResponseDto> {
    return this.reportService.getReport(id, req.user.id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a report by id' })
  @ApiResponse({ status: 204 })
  async deleteReport(
    @Param('id', ParseIntPipe) id: number,
    @Request() req: { user: AuthenticatedUser },
  ): Promise<void> {
    return this.reportService.deleteReport(id, req.user.id);
  }
}
