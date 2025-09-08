import { NextRequest, NextResponse } from "next/server";

interface NormaDetalhada {
  id: string;
  titulo: string;
  codigo: string;
  categoria: string;
  tipo: string;
  versao: string;
  dataAtualizacao: string;
  proximaRevisao: string;
  status: string;
  descricao: string;
  aplicabilidade: string[];
  link?: string;
  prazoImplementacao?: string;
  multa?: string;
  orgaoRegulador?: string;
  beneficios: string[];
  controles: string[];
  implementacao: {
    etapas: string[];
    recursos: string[];
    custos: string;
    riscos: string[];
  };
  documentos: {
    checklist: boolean;
    template: boolean;
    guia: boolean;
    assessment: boolean;
  };
}

const normasCompletas: NormaDetalhada[] = [
  {
    id: "lgpd",
    titulo: "Lei Geral de Proteção de Dados - LGPD",
    codigo: "Lei nº 13.709/2018",
    categoria: "nacional",
    tipo: "obrigatoria",
    versao: "2024",
    dataAtualizacao: "2024-08-01",
    proximaRevisao: "2025-08-01",
    status: "vigente",
    descricao: "Regula o tratamento de dados pessoais, inclusive nos meios digitais, por pessoa natural ou por pessoa jurídica de direito público ou privado.",
    aplicabilidade: ["Todas as empresas que tratam dados pessoais", "Órgãos públicos", "Pessoas físicas"],
    multa: "Até R$ 50 milhões ou 2% do faturamento",
    orgaoRegulador: "ANPD - Autoridade Nacional de Proteção de Dados",
    prazoImplementacao: "Já em vigor desde setembro de 2020",
    beneficios: [
      "Conformidade legal obrigatória no Brasil",
      "Redução de riscos de vazamento de dados",
      "Melhoria da confiança dos clientes",
      "Otimização de processos de dados",
      "Vantagem competitiva no mercado"
    ],
    controles: [
      "Mapeamento de dados pessoais",
      "Base legal para tratamento",
      "Consentimento adequado",
      "Direitos dos titulares",
      "Segurança da informação",
      "Relatório de Impacto (RIPD)",
      "Canal de comunicação com titular",
      "Registro de atividades de tratamento"
    ],
    implementacao: {
      etapas: [
        "Diagnóstico e mapeamento de dados",
        "Adequação das bases legais",
        "Implementação de controles técnicos",
        "Treinamento de equipes",
        "Elaboração de políticas e procedimentos",
        "Teste e validação",
        "Monitoramento contínuo"
      ],
      recursos: [
        "Equipe jurídica especializada",
        "Consultor em proteção de dados",
        "Ferramentas de gestão de dados",
        "Sistema de controle de acesso",
        "Plataforma de gestão de consentimento"
      ],
      custos: "R$ 15.000 - R$ 150.000 (dependendo do porte)",
      riscos: [
        "Multas de até R$ 50 milhões",
        "Danos à reputação",
        "Perda de clientes",
        "Processos judiciais",
        "Suspensão de atividades"
      ]
    },
    documentos: {
      checklist: true,
      template: true,
      guia: true,
      assessment: true
    }
  },
  {
    id: "iso27001",
    titulo: "ISO/IEC 27001:2022 - Sistema de Gestão de Segurança da Informação",
    codigo: "ISO/IEC 27001:2022",
    categoria: "iso",
    tipo: "voluntaria",
    versao: "2022",
    dataAtualizacao: "2022-10-25",
    proximaRevisao: "2027-10-25",
    status: "vigente",
    descricao: "Especifica os requisitos para estabelecer, implementar, manter e melhorar continuamente um sistema de gestão da segurança da informação.",
    aplicabilidade: ["Todas as organizações", "Setor público", "Setor privado"],
    link: "https://www.iso.org/standard/27001",
    prazoImplementacao: "6-18 meses",
    beneficios: [
      "Certificação internacionalmente reconhecida",
      "Redução significativa de riscos de segurança",
      "Melhoria da confiança de stakeholders",
      "Vantagem competitiva em licitações",
      "Processo de melhoria contínua",
      "Conformidade com requisitos legais",
      "Redução de custos operacionais"
    ],
    controles: [
      "Políticas de segurança da informação",
      "Organização da segurança da informação",
      "Segurança de recursos humanos",
      "Gestão de ativos",
      "Controle de acesso",
      "Criptografia",
      "Segurança física e do ambiente",
      "Segurança das operações",
      "Segurança das comunicações",
      "Aquisição, desenvolvimento e manutenção de sistemas",
      "Relacionamentos com fornecedores",
      "Gestão de incidentes de segurança da informação",
      "Aspectos da segurança da informação na gestão da continuidade do negócio",
      "Conformidade"
    ],
    implementacao: {
      etapas: [
        "Definição do escopo do SGSI",
        "Análise de riscos de segurança",
        "Seleção e implementação de controles",
        "Treinamento e conscientização",
        "Monitoramento e medição",
        "Auditoria interna",
        "Análise crítica pela direção",
        "Auditoria de certificação"
      ],
      recursos: [
        "Consultor certificado ISO 27001",
        "Equipe interna de segurança",
        "Ferramentas de gestão de riscos",
        "Sistemas de monitoramento",
        "Organismo certificador acreditado"
      ],
      custos: "R$ 50.000 - R$ 500.000 (dependendo do escopo)",
      riscos: [
        "Vazamento de informações confidenciais",
        "Interrupção de negócios",
        "Perda de credibilidade",
        "Não conformidade regulatória",
        "Multas e penalidades"
      ]
    },
    documentos: {
      checklist: true,
      template: true,
      guia: true,
      assessment: true
    }
  },
  {
    id: "nist-csf",
    titulo: "NIST Cybersecurity Framework 2.0",
    codigo: "NIST CSF 2.0",
    categoria: "nist",
    tipo: "recomendada",
    versao: "2.0",
    dataAtualizacao: "2024-02-26",
    proximaRevisao: "2029-02-26",
    status: "nova",
    descricao: "Framework para melhorar a segurança cibernética e a resiliência de infraestruturas críticas.",
    aplicabilidade: ["Infraestruturas críticas", "Organizações governamentais", "Empresas privadas"],
    link: "https://www.nist.gov/cyberframework",
    prazoImplementacao: "9-24 meses",
    beneficios: [
      "Abordagem baseada em riscos",
      "Flexibilidade de implementação",
      "Reconhecimento internacional",
      "Melhoria da postura de cibersegurança",
      "Facilita comunicação com stakeholders",
      "Redução de custos de incidentes",
      "Melhoria da resiliência organizacional"
    ],
    controles: [
      "GOVERN (GV): Governança organizacional",
      "IDENTIFY (ID): Gestão de ativos e riscos",
      "PROTECT (PR): Salvaguardas apropriadas",
      "DETECT (DE): Detecção de eventos",
      "RESPOND (RS): Atividades de resposta",
      "RECOVER (RC): Planos de recuperação"
    ],
    implementacao: {
      etapas: [
        "Avaliação do perfil atual",
        "Definição do perfil alvo",
        "Identificação de gaps",
        "Priorização de ações",
        "Implementação de controles",
        "Monitoramento contínuo",
        "Revisão e atualização"
      ],
      recursos: [
        "Especialista em NIST CSF",
        "Equipe de cibersegurança",
        "Ferramentas de assessment",
        "Plataformas de monitoramento",
        "Sistemas de resposta a incidentes"
      ],
      custos: "R$ 75.000 - R$ 1.000.000 (dependendo da organização)",
      riscos: [
        "Ataques cibernéticos",
        "Perda de dados críticos",
        "Interrupção de serviços",
        "Danos à reputação",
        "Impactos financeiros"
      ]
    },
    documentos: {
      checklist: true,
      template: false,
      guia: true,
      assessment: true
    }
  },
  {
    id: "gdpr",
    titulo: "General Data Protection Regulation - GDPR",
    codigo: "Regulamento (UE) 2016/679",
    categoria: "internacional",
    tipo: "obrigatoria",
    versao: "2018",
    dataAtualizacao: "2018-05-25",
    proximaRevisao: "2025-05-25",
    status: "vigente",
    descricao: "Regulamento da União Europeia sobre proteção de dados e privacidade na UE e Área Econômica Europeia.",
    aplicabilidade: ["Empresas que operam na UE", "Processadores de dados de cidadãos europeus"],
    multa: "Até €20 milhões ou 4% do faturamento global",
    orgaoRegulador: "Autoridades de Proteção de Dados da UE",
    prazoImplementacao: "6-18 meses",
    beneficios: [
      "Acesso ao mercado europeu",
      "Harmonização com LGPD",
      "Melhoria de processos de dados",
      "Aumento da confiança internacional",
      "Redução de riscos regulatórios",
      "Vantagem competitiva global"
    ],
    controles: [
      "Base legal para processamento",
      "Consentimento explícito",
      "Direitos dos titulares (ARCO)",
      "Data Protection by Design",
      "Data Protection Impact Assessment (DPIA)",
      "Notificação de violações",
      "Data Protection Officer (DPO)",
      "Transferências internacionais"
    ],
    implementacao: {
      etapas: [
        "Mapeamento de dados pessoais",
        "Avaliação de bases legais",
        "Implementação de direitos dos titulares",
        "Procedimentos de violação",
        "Designação de DPO",
        "Contratos com processadores",
        "Treinamento de equipes",
        "Monitoramento de conformidade"
      ],
      recursos: [
        "Data Protection Officer",
        "Advogado especialista em GDPR",
        "Sistemas de gestão de dados",
        "Ferramentas de consent management",
        "Plataforma de direitos dos titulares"
      ],
      custos: "€25.000 - €500.000 (dependendo do escopo)",
      riscos: [
        "Multas de até €20 milhões",
        "Exclusão do mercado europeu",
        "Processos de titulares",
        "Danos à reputação internacional",
        "Perda de parceiros comerciais"
      ]
    },
    documentos: {
      checklist: true,
      template: true,
      guia: true,
      assessment: true
    }
  },
  {
    id: "pci-dss",
    titulo: "Payment Card Industry Data Security Standard",
    codigo: "PCI DSS v4.0",
    categoria: "setor",
    tipo: "obrigatoria",
    versao: "4.0",
    dataAtualizacao: "2022-03-31",
    proximaRevisao: "2025-03-31",
    status: "vigente",
    descricao: "Padrão de segurança para organizações que processam, armazenam ou transmitem dados de cartões de pagamento.",
    aplicabilidade: ["Comerciantes", "Processadores de pagamento", "Bancos", "Provedores de serviços"],
    multa: "US$ 5.000 a US$ 100.000 por mês",
    orgaoRegulador: "PCI Security Standards Council",
    prazoImplementacao: "6-12 meses",
    beneficios: [
      "Proteção contra fraudes",
      "Redução de riscos financeiros",
      "Conformidade obrigatória do setor",
      "Melhoria da confiança dos clientes",
      "Evita penalidades das bandeiras",
      "Redução de custos de incidentes"
    ],
    controles: [
      "Firewall e configuração de rede",
      "Proteção de dados do portador do cartão",
      "Programa de gerenciamento de vulnerabilidades",
      "Controle de acesso forte",
      "Monitoramento regular de redes",
      "Política de segurança da informação",
      "Criptografia de dados em trânsito",
      "Teste de segurança regular",
      "Gestão de identidades",
      "Segurança física",
      "Monitoramento de logs",
      "Resposta a incidentes"
    ],
    implementacao: {
      etapas: [
        "Determinação do nível de compliance",
        "Auditoria de ambiente atual",
        "Implementação de controles técnicos",
        "Configuração de monitoramento",
        "Testes de penetração",
        "Documentação de políticas",
        "Validação de compliance",
        "Certificação anual"
      ],
      recursos: [
        "QSA (Qualified Security Assessor)",
        "Especialista em PCI DSS",
        "Ferramentas de scanning",
        "Sistemas de criptografia",
        "Plataformas de monitoramento"
      ],
      custos: "US$ 30.000 - US$ 300.000 (dependendo do nível)",
      riscos: [
        "Multas mensais significativas",
        "Perda de credenciamento",
        "Responsabilidade por fraudes",
        "Danos à reputação",
        "Perda de parceiros comerciais"
      ]
    },
    documentos: {
      checklist: true,
      template: false,
      guia: true,
      assessment: true
    }
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoria = searchParams.get('categoria');
    const tipo = searchParams.get('tipo');
    const status = searchParams.get('status');
    const detalhada = searchParams.get('detalhada');
    const id = searchParams.get('id');

    // Se um ID específico for solicitado
    if (id) {
      const norma = normasCompletas.find(n => n.id === id);
      if (!norma) {
        return NextResponse.json({ error: 'Norma não encontrada' }, { status: 404 });
      }
      return NextResponse.json(norma);
    }

    let normasFiltered = [...normasCompletas];

    // Aplicar filtros
    if (categoria && categoria !== 'all') {
      normasFiltered = normasFiltered.filter(norma => norma.categoria === categoria);
    }

    if (tipo && tipo !== 'all') {
      normasFiltered = normasFiltered.filter(norma => norma.tipo === tipo);
    }

    if (status && status !== 'all') {
      normasFiltered = normasFiltered.filter(norma => norma.status === status);
    }

    // Se não for detalhada, retornar apenas informações básicas
    if (detalhada !== 'true') {
      const normasBasicas = normasFiltered.map(norma => ({
        id: norma.id,
        titulo: norma.titulo,
        codigo: norma.codigo,
        categoria: norma.categoria,
        tipo: norma.tipo,
        versao: norma.versao,
        status: norma.status,
        descricao: norma.descricao,
        aplicabilidade: norma.aplicabilidade,
        multa: norma.multa,
        orgaoRegulador: norma.orgaoRegulador
      }));
      return NextResponse.json(normasBasicas);
    }

    return NextResponse.json(normasFiltered);

  } catch (error) {
    console.error('Erro ao buscar normas:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { normaId, tipoConsulta } = body;

    if (!normaId) {
      return NextResponse.json({ error: 'ID da norma é obrigatório' }, { status: 400 });
    }

    const norma = normasCompletas.find(n => n.id === normaId);
    if (!norma) {
      return NextResponse.json({ error: 'Norma não encontrada' }, { status: 404 });
    }

    // Simular geração de documentos ou assessments
    switch (tipoConsulta) {
      case 'gap-analysis':
        return NextResponse.json({
          tipo: 'Gap Analysis',
          norma: norma.titulo,
          recomendacoes: [
            'Implementar controles de acesso mais rigorosos',
            'Melhorar documentação de políticas',
            'Realizar treinamentos regulares',
            'Implementar monitoramento contínuo'
          ],
          prioridadeAlta: 3,
          prioridadeMedia: 7,
          prioridadeBaixa: 2,
          tempoEstimado: '3-6 meses',
          custoEstimado: 'R$ 25.000 - R$ 75.000'
        });

      case 'roadmap':
        return NextResponse.json({
          tipo: 'Roadmap de Implementação',
          norma: norma.titulo,
          fases: [
            {
              fase: 1,
              titulo: 'Avaliação Inicial',
              duracao: '2-4 semanas',
              atividades: ['Diagnóstico atual', 'Identificação de gaps', 'Definição de escopo']
            },
            {
              fase: 2,
              titulo: 'Planejamento',
              duracao: '3-6 semanas',
              atividades: ['Plano de implementação', 'Definição de recursos', 'Cronograma detalhado']
            },
            {
              fase: 3,
              titulo: 'Implementação',
              duracao: '12-24 semanas',
              atividades: ['Implementação de controles', 'Treinamentos', 'Documentação']
            },
            {
              fase: 4,
              titulo: 'Validação',
              duracao: '4-8 semanas',
              atividades: ['Testes', 'Auditoria interna', 'Correções']
            }
          ]
        });

      default:
        return NextResponse.json({
          tipo: 'Informações Gerais',
          norma: norma.titulo,
          beneficios: norma.beneficios,
          implementacao: norma.implementacao
        });
    }

  } catch (error) {
    console.error('Erro ao processar consulta:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
