import { ERating, ESeverity } from '@common/enums';
import { PrismaService } from '@common/prisma/prisma.service';
import { AgentApiService } from '@modules/agent-api/agent-api.service';
import { AnalysisResultResponseDto } from '@modules/report/dto/create-report.dto';
import { TextFormattingService } from '@modules/text-formatting/text-formatting.service';
import { Injectable } from '@nestjs/common';
import { extractText } from 'unpdf';

@Injectable()
export class ReportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly agentApiService: AgentApiService,
    private readonly textFormattingService: TextFormattingService,
  ) {}

  async createReport(
    cgvText: string,
    userId: number,
  ): Promise<AnalysisResultResponseDto> {
    const cleanText = this.textFormattingService.toPlainText(cgvText);
    return this.analyzeAndSave(cleanText, userId);
  }

  async createReportFromPdf(
    buffer: Buffer,
    userId: number,
  ): Promise<AnalysisResultResponseDto> {
    const { text } = await extractText(new Uint8Array(buffer), {
      mergePages: true,
    });
    const cleanText = this.textFormattingService.toPlainText(text);
    return this.analyzeAndSave(cleanText, userId);
  }

  async getReports(userId: number): Promise<AnalysisResultResponseDto[]> {
    const reports = await this.prisma.report.findMany({
      where: { user_id: userId },
      include: { clauses: true },
    });
    return reports.map((report) => this.toDto(report));
  }

  async getReport(
    id: number,
    userId: number,
  ): Promise<AnalysisResultResponseDto> {
    const report = await this.prisma.report.findFirstOrThrow({
      where: { id, user_id: userId },
      include: { clauses: true },
    });
    return this.toDto(report);
  }

  async deleteReport(id: number, userId: number): Promise<void> {
    await this.prisma.report.delete({
      where: { id, user_id: userId },
    });
  }

  private async analyzeAndSave(
    cleanText: string,
    userId: number,
  ): Promise<AnalysisResultResponseDto> {
    const raw = await this.agentApiService.analyze(cleanText);
    const rawString = String(raw)
      .split('```json')
      .filter(Boolean)
      .pop()!
      .replace(/```/g, '')
      .trim();
    const blackBoxResult = JSON.parse(rawString) as {
      site: string;
      analyzed_at: string;
      global_score: number;
      rating: ERating;
      clauses: {
        type: string;
        content: string;
        severity: ESeverity;
        score_impact: number;
      }[];
    };

    const report = await this.prisma.report.create({
      data: {
        site: blackBoxResult.site,
        analyzed_at: new Date(blackBoxResult.analyzed_at),
        global_score: blackBoxResult.global_score,
        rating: blackBoxResult.rating,
        user_id: userId,
        clauses: {
          create: blackBoxResult.clauses.map((clause) => ({
            type: clause.type,
            content: clause.content,
            severity: clause.severity,
            score_impact: clause.score_impact,
          })),
        },
      },
      include: { clauses: true },
    });

    return this.toDto(report);
  }

  private toDto(report: any): AnalysisResultResponseDto {
    return {
      site: report.site,
      analyzed_at: report.analyzed_at,
      global_score: report.global_score,
      rating: report.rating,
      clauses: report.clauses.map((clause: any) => ({
        type: clause.type,
        content: clause.content,
        severity: clause.severity,
        score_impact: clause.score_impact,
      })),
    };
  }
}
