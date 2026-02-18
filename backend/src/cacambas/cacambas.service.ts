import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { Prisma, StatusCacamba } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AtualizarCacambaDto } from './dto/atualizar-cacamba.dto';
import { CriarCacambaDto } from './dto/criar-cacamba.dto';
import { CriarLocacaoDto } from './dto/criar-locacao.dto';

@Injectable()
export class CacambasService {
  constructor(private readonly prisma: PrismaService) {}

  async criarCacamba(dto: CriarCacambaDto) {
    try {
      return await this.prisma.cacamba.create({
        data: {
          numeroSerie: dto.numeroSerie.trim().toUpperCase(),
          cor: dto.cor.trim()
        }
      });
    } catch (erro) {
      if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === 'P2002') {
        throw new BadRequestException('Número de série já cadastrado');
      }
      throw erro;
    }
  }

  async listarCacambas(filtros: { numeroSerie?: string; status?: string }) {
    const where: Prisma.CacambaWhereInput = {};
    if (filtros.numeroSerie) {
      where.numeroSerie = {
        contains: filtros.numeroSerie,
        mode: 'insensitive'
      };
    }
    if (filtros.status) {
      if (filtros.status === 'ENCERRADO') {
        where.status = StatusCacamba.DISPONIVEL;
        where.locacoes = {
          some: {
            dataFim: { not: null }
          }
        };
      } else if (filtros.status === 'VENCIDO') {
        where.status = StatusCacamba.ALUGADA;
        where.locacoes = {
          some: {
            dataFim: null,
            dataPrevistaFim: { lt: new Date() }
          }
        };
      } else {
        where.status = filtros.status as StatusCacamba;
      }
    }

    const cacambas = await this.prisma.cacamba.findMany({
      where,
      orderBy: { criadoEm: 'desc' },
      include: {
        locacoes: {
          orderBy: { dataInicio: 'desc' },
          take: 1
        }
      }
    });

    return cacambas.map(({ locacoes, ...cacamba }) => ({
      ...cacamba,
      ultimaLocacao: locacoes[0] ?? null
    }));
  }

  async buscarCacamba(id: string) {
    const cacamba = await this.prisma.cacamba.findUnique({
      where: { id },
      include: {
        locacoes: {
          orderBy: { dataInicio: 'desc' },
          take: 1
        }
      }
    });

    if (!cacamba) {
      throw new NotFoundException('Caçamba não encontrada');
    }

    const { locacoes, ...resto } = cacamba;
    return { ...resto, ultimaLocacao: locacoes[0] ?? null };
  }

  async atualizarCacamba(id: string, dto: AtualizarCacambaDto) {
    await this.validarExistencia(id);

    try {
      return await this.prisma.cacamba.update({
        where: { id },
        data: {
          numeroSerie: dto.numeroSerie ? dto.numeroSerie.trim().toUpperCase() : undefined,
          cor: dto.cor ? dto.cor.trim() : undefined
        }
      });
    } catch (erro) {
      if (erro instanceof Prisma.PrismaClientKnownRequestError && erro.code === 'P2002') {
        throw new BadRequestException('Número de série já cadastrado');
      }
      throw erro;
    }
  }

  async excluirCacamba(id: string) {
    await this.validarExistencia(id);

    const [, cacambaExcluida] = await this.prisma.$transaction([
      this.prisma.locacao.deleteMany({ where: { cacambaId: id } }),
      this.prisma.cacamba.delete({ where: { id } })
    ]);

    return cacambaExcluida;
  }

  async criarLocacao(cacambaId: string, dto: CriarLocacaoDto) {
    const cacamba = await this.prisma.cacamba.findUnique({ where: { id: cacambaId } });

    if (!cacamba) {
      throw new NotFoundException('Caçamba não encontrada');
    }

    if (cacamba.status === StatusCacamba.ALUGADA) {
      throw new BadRequestException('Caçamba já está alugada');
    }

    const cepLimpo = dto.cep.replace(/\D/g, '');

    const dataInicio = new Date();
    const dataPrevistaFim = new Date(dataInicio);
    dataPrevistaFim.setDate(dataPrevistaFim.getDate() + dto.diasLocacao);

    const [locacao] = await this.prisma.$transaction([
      this.prisma.locacao.create({
        data: {
          cacambaId,
          cep: cepLimpo,
          logradouro: dto.logradouro.trim(),
          bairro: dto.bairro.trim(),
          cidade: dto.cidade.trim(),
          diasLocacao: dto.diasLocacao,
          dataInicio,
          dataPrevistaFim
        }
      }),
      this.prisma.cacamba.update({
        where: { id: cacambaId },
        data: { status: StatusCacamba.ALUGADA }
      })
    ]);

    return locacao;
  }

  async listarHistorico(cacambaId: string) {
    await this.validarExistencia(cacambaId);

    return this.prisma.locacao.findMany({
      where: { cacambaId },
      orderBy: { dataInicio: 'desc' }
    });
  }

  async encerrarLocacao(locacaoId: string) {
    const locacao = await this.prisma.locacao.findUnique({
      where: { id: locacaoId }
    });

    if (!locacao) {
      throw new NotFoundException('Locação não encontrada');
    }

    if (locacao.dataFim) {
      throw new BadRequestException('Locação já encerrada');
    }

    const [locacaoEncerrada] = await this.prisma.$transaction([
      this.prisma.locacao.update({
        where: { id: locacaoId },
        data: { dataFim: new Date() }
      }),
      this.prisma.cacamba.update({
        where: { id: locacao.cacambaId },
        data: { status: StatusCacamba.DISPONIVEL }
      })
    ]);

    return locacaoEncerrada;
  }

  private async validarExistencia(id: string) {
    const existe = await this.prisma.cacamba.findUnique({
      where: { id },
      select: { id: true }
    });

    if (!existe) {
      throw new NotFoundException('Caçamba não encontrada');
    }
  }
}

