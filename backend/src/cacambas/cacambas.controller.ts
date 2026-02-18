import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { StatusCacamba } from '@prisma/client';
import { CacambasService } from './cacambas.service';
import { AtualizarCacambaDto } from './dto/atualizar-cacamba.dto';
import { CriarCacambaDto } from './dto/criar-cacamba.dto';
import { CriarLocacaoDto } from './dto/criar-locacao.dto';

@ApiTags('cacambas')
@Controller('cacambas')
export class CacambasController {
  constructor(private readonly service: CacambasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar caçambas com filtros' })
  @ApiQuery({ name: 'numeroSerie', required: false })
  @ApiQuery({
    name: 'status',
    required: false,
    enum: ['ALUGADA', 'DISPONIVEL', 'ENCERRADO', 'VENCIDO']
  })
  async listar(
    @Query('numeroSerie') numeroSerie?: string,
    @Query('status') status?: string
  ) {
    const statusNormalizado = status ? status.toUpperCase() : undefined;
    if (
      statusNormalizado &&
      statusNormalizado !== 'ALUGADA' &&
      statusNormalizado !== 'DISPONIVEL' &&
      statusNormalizado !== 'ENCERRADO' &&
      statusNormalizado !== 'VENCIDO'
    ) {
      throw new BadRequestException('Status inválido');
    }

    return this.service.listarCacambas({
      numeroSerie,
      status: statusNormalizado
    });
  }

  @Post()
  @ApiOperation({ summary: 'Criar nova caçamba' })
  @ApiBody({ type: CriarCacambaDto })
  async criar(@Body() dto: CriarCacambaDto) {
    return this.service.criarCacamba(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar caçamba por id' })
  @ApiParam({ name: 'id' })
  async buscar(@Param('id') id: string) {
    return this.service.buscarCacamba(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar caçamba' })
  @ApiParam({ name: 'id' })
  @ApiBody({ type: AtualizarCacambaDto })
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarCacambaDto) {
    return this.service.atualizarCacamba(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Excluir caçamba' })
  @ApiParam({ name: 'id' })
  async excluir(@Param('id') id: string) {
    return this.service.excluirCacamba(id);
  }

  @Post(':id/locacoes')
  @ApiOperation({ summary: 'Criar locação para a caçamba' })
  @ApiParam({ name: 'id' })
  @ApiBody({ type: CriarLocacaoDto })
  async alugar(@Param('id') id: string, @Body() dto: CriarLocacaoDto) {
    return this.service.criarLocacao(id, dto);
  }

  @Get(':id/locacoes')
  @ApiOperation({ summary: 'Listar histórico de locações' })
  @ApiParam({ name: 'id' })
  async listarHistorico(@Param('id') id: string) {
    return this.service.listarHistorico(id);
  }

  @Patch('locacoes/:locacaoId/encerrar')
  @ApiOperation({ summary: 'Encerrar uma locação' })
  @ApiParam({ name: 'locacaoId' })
  async encerrar(@Param('locacaoId') locacaoId: string) {
    return this.service.encerrarLocacao(locacaoId);
  }
}

