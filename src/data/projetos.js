export const projetos = [
  {
    slug: 'questoes-aqui',
    nome: 'Questões Aqui',
    descricao: 'Plataforma de questões de concursos, vestibulares, Enem e OAB, com simulados e correção de redação.',
    imagem: '/img/projetos/questoes-aqui.jpg',
    links: [{ nome: 'Acessar o Questões Aqui', url: 'https://www.questoesaqui.com/' }],
    secoes: [
      {
        paragrafos: [
          'O Questões Aqui nasceu em casa, no início da pandemia. Quem estudava para concursos por perto não encontrava um site gratuito e agradável para resolver questões, e a SunSale resolveu criar um.',
          'Depois vieram as provas do IFTM, da UFU e do Enem. A plataforma foi compartilhada com professores e com a prefeitura de Uberlândia, e hoje reúne mais de 1.000 usuários e mais de 40 mil respostas, de várias partes do Brasil.'
        ]
      },
      {
        titulo: 'O que a plataforma oferece',
        itens: [
          'Questões de concursos, vestibulares, Enem e OAB, com filtros por matéria, prova e banca.',
          'Simulado completo do Enem, com nota calculada por TRI, o método que considera a dificuldade de cada questão.',
          'Correção de redação com apoio de inteligência artificial.',
          'Comentários nas questões e acompanhamento de desempenho.'
        ]
      },
      {
        titulo: 'Para quem é',
        paragrafos: ['Para quem estuda por conta própria, para professores que procuram questões para as aulas e para quem quer treinar com provas anteriores. O uso é gratuito, com um plano premium opcional.']
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['O site é feito em React, com uma API em .NET e banco de dados SQL Server, hospedados no Azure. O projeto já passou por várias reescritas, e cada uma aproveitou o que foi aprendido na anterior.']
      }
    ]
  },
  {
    slug: 'aprova',
    nome: 'Aprova',
    descricao: 'Preparatórios para o Enem, a UFU, os Institutos Federais, a OAB, o ITA e a Fuvest, com provas anteriores e simulados.',
    imagem: '/img/projetos/aprova.jpg',
    links: [
      { nome: 'AprovaENEM', url: 'https://aprova-enem.sunsalesystem.com.br/' },
      { nome: 'AprovaUFU', url: 'https://aprova-ufu.sunsalesystem.com.br/' },
      { nome: 'AprovaIF', url: 'https://aprova-if.sunsalesystem.com.br/' },
      { nome: 'AprovaOAB', url: 'https://aprova-oab.sunsalesystem.com.br/' },
      { nome: 'AprovaITA', url: 'https://aprova-ita.sunsalesystem.com.br/' },
      { nome: 'AprovaFuvest', url: 'https://aprova-fuvest.sunsalesystem.com.br/' }
    ],
    secoes: [
      {
        paragrafos: ['O Aprova é uma família de sites de preparação para provas. Cada site é focado em um exame, com conteúdo, regras e visual próprios, para que o estudante encontre só o que importa para a prova que vai fazer.']
      },
      {
        titulo: 'Os sites da família',
        itens: [
          'AprovaENEM: simulado completo com nota TRI, redação com correção por IA e comparação com o Sisu.',
          'AprovaUFU: provas anteriores do vestibular da UFU, questões comentadas e redação com correção por IA.',
          'AprovaIF: provas anteriores comentadas, simulados e notas de corte dos processos seletivos de Institutos Federais e do CEFET-MG.',
          'AprovaOAB: provas comentadas, simulado de 80 questões, trilha pelos temas que mais caem na 1ª fase e treino da 2ª fase com correção por IA.',
          'AprovaITA: provas comentadas da 1ª fase, simulado de 5 horas e os mínimos por matéria.',
          'AprovaFuvest: provas da 1ª fase comentadas, simulado de 5 horas, redação e questões da 2ª fase com correção por IA.'
        ]
      },
      {
        titulo: 'O desafio: um código, vários produtos',
        paragrafos: ['Todos os sites saem do mesmo repositório. A marca é escolhida no momento da publicação, e cada versão leva apenas os próprios dados: provas, textos, cores, regras de nota e endereço. Uma correção feita uma vez chega a todos.']
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['Os sites são feitos em React e Vite, com APIs em .NET que compartilham as questões do Questões Aqui. O login e as assinaturas ficam no Sunsale Pedidos. São projetos independentes, sem vínculo oficial com as instituições que aplicam as provas.']
      }
    ]
  },
  {
    slug: 'data-spark',
    nome: 'Data Spark',
    descricao: 'Consultas públicas, geradores de dados para testes e ferramentas online de texto, imagem e cálculo.',
    imagem: '/img/projetos/data-spark.jpg',
    links: [{ nome: 'Acessar o Data Spark', url: 'https://data-spark.sunsalesystem.com.br/' }],
    secoes: [
      {
        paragrafos: ['O Data Spark junta em um só lugar as pequenas ferramentas que, no dia a dia de quem desenvolve software, costumam ficar espalhadas por vários sites.']
      },
      {
        titulo: 'O que você encontra',
        itens: [
          'Consultas de CNPJ, CEP, bancos, feriados, tabela FIPE, nomes do IBGE e processos no CNJ.',
          'Estimativa do IPVA 2027 por estado, a partir da tabela FIPE.',
          'Dados fictícios para testes: pessoas, empresas, cartões, veículos e escolas, além de senhas e GUIDs.',
          'Formatação de JSON e texto, QR Code, compressão de imagens e vídeos e calculadoras.'
        ]
      },
      {
        titulo: 'Privacidade no uso',
        paragrafos: ['Imagens, vídeos e textos das ferramentas são processados no próprio navegador, sem envio dos arquivos para um servidor. Nas consultas, só o valor pesquisado é enviado ao serviço que responde.']
      },
      {
        titulo: 'Como usar',
        paragrafos: ['As páginas abrem sem login. O uso é gratuito, com limites, e há um plano premium opcional. O site é feito em React, com uma API em .NET.']
      }
    ]
  },
  {
    slug: 'tabuada-divertida',
    nome: 'Tabuada Divertida',
    descricao: 'Jogo educativo que transforma o treino da tabuada em um desafio contra o tempo.',
    imagem: '/img/projetos/tabuada-divertida.jpg',
    links: [{ nome: 'Jogar o Tabuada Divertida', url: 'https://www.tabuadadivertida.com/' }],
    secoes: [
      {
        paragrafos: [
          'O Tabuada Divertida é inspirado em um jogo de computador usado em escolas de Uberlândia, em que o objetivo era acertar o maior número possível de contas em menos tempo, em uma rodada de 100 questões.',
          'O fundador da SunSale, Rodrigo, conheceu esse jogo na 4ª série e participou do campeonato municipal da época. Desde o início da graduação, ele quis recriar a experiência.'
        ]
      },
      {
        titulo: 'Do desktop para a web',
        paragrafos: ['O jogo já teve versões para computador em Java e em C#. A versão atual funciona no navegador, feita em React com uma API em .NET. O projeto começou para ajudar as sobrinhas do Rodrigo a praticar tabuada.']
      },
      {
        titulo: 'Uso em sala de aula',
        paragrafos: ['O site foi divulgado em Uberlândia, e vários professores usam o jogo como recurso educacional. O formato de desafio ajuda a repetir as contas sem que o treino pareça uma lista de exercícios.']
      }
    ]
  },
  {
    slug: 'reconta',
    nome: 'Reconta',
    descricao: 'Transforma a conversa do grupo do WhatsApp em estatísticas, rankings e uma retrospectiva para compartilhar.',
    imagem: '/img/projetos/reconta.jpg',
    links: [{ nome: 'Acessar o Reconta', url: 'https://reconta.sunsalesystem.com.br/' }],
    secoes: [
      {
        paragrafos: ['O Reconta lê o arquivo de conversa exportado do WhatsApp e conta a história do grupo: quem mais fala, em que horários, as palavras e os emojis favoritos e os momentos mais movimentados.']
      },
      {
        titulo: 'O que ele mostra',
        itens: [
          'Painel com gráficos, calendário e comparação entre participantes.',
          'Premiações com critérios visíveis.',
          'Retrospectiva por ano, para o grupo e para cada pessoa.',
          'Exportação em imagem, PDF e planilha, com opção de ocultar os nomes.'
        ]
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['O site é feito em React e TypeScript. A leitura da conversa e os cálculos acontecem no próprio navegador, em um processo separado da tela, para que ela não trave mesmo com conversas longas. O Reconta não tem vínculo com o WhatsApp.']
      }
    ]
  },
  {
    slug: 'sunsale-pedidos',
    nome: 'Sunsale Pedidos',
    descricao: 'Página de pagamento com a sua marca, assinaturas, cupons e login de clientes para o seu site ou sistema.',
    imagem: '/img/projetos/sunsale-pedidos.jpg',
    links: [{ nome: 'Conhecer o Sunsale Pedidos', url: 'https://pedidos.sunsalesystem.com.br/' }],
    secoes: [
      {
        paragrafos: ['Todo produto digital precisa das mesmas coisas para vender: uma página de pagamento, o controle das assinaturas e um login para os clientes. Em vez de refazer tudo a cada projeto, a SunSale criou um sistema único para todos.']
      },
      {
        titulo: 'O que ele faz',
        itens: [
          'Página de pagamento com nome, logo e cores de cada projeto, com Pix, cartão e boleto.',
          'Assinaturas com renovação automática e cancelamento pelo cliente.',
          'Cupons de desconto.',
          'Cadastro, login e recuperação de senha, com os usuários de cada projeto separados.',
          'Avisos automáticos para o sistema de destino, com novas tentativas se ele estiver fora do ar.'
        ]
      },
      {
        titulo: 'Onde é usado',
        paragrafos: ['O Sunsale Pedidos atende o Questões Aqui, os sites da família Aprova, o Reconta e o Data Spark.']
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['O site é feito em React e Vite, com uma API em .NET 8 e banco PostgreSQL. Os pagamentos são processados pelo Asaas, sem que os dados do cartão fiquem guardados no sistema.']
      }
    ]
  },
  {
    slug: 'crudforms',
    nome: 'CrudForms',
    descricao: 'Aplicativo para Windows que consulta e edita bancos de dados sem precisar escrever comandos.',
    imagem: '/img/projetos/crudforms.jpg',
    links: [{ nome: 'Conhecer o CrudForms', url: 'https://crudforms.sunsalesystem.com.br/' }],
    secoes: [
      {
        paragrafos: ['O CrudForms nasceu de uma situação comum: analistas que precisavam de uma informação pediam capturas de tela do sistema, em vez de consultar o banco de dados. Com ele, a pessoa consulta e altera os dados por telas simples, sem conhecer comandos de banco.']
      },
      {
        titulo: 'O que ele faz',
        itens: [
          'Inclui, consulta, altera e exclui registros das tabelas.',
          'Gera relatórios e exporta dados em JSON, CSV e XML.',
          'Monta o diagrama do banco, com os relacionamentos entre as tabelas.'
        ]
      },
      {
        titulo: 'Bancos de dados atendidos',
        paragrafos: ['SQL Server, Oracle, Firebird, PostgreSQL, MySQL e SQLite. As informações de conexão ficam salvas no próprio computador, para não precisar configurar de novo a cada uso.']
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['O aplicativo usa .NET Framework 4.8, e o site em que ele é distribuído foi feito em React e .NET 8.']
      }
    ]
  },
  {
    slug: 'portal-rh',
    nome: 'Portal RH',
    descricao: 'Gestão de equipes para várias empresas: alocações, apontamento de horas e quadros de tarefas.',
    imagem: '/img/projetos/portal-rh.jpg',
    links: [{ nome: 'Conhecer o Portal RH', url: 'https://portalrh.sunsalesystem.com.br/' }],
    secoes: [
      {
        paragrafos: ['O Portal RH reúne em um só lugar a gestão de profissionais, clientes e projetos: quem está em qual projeto, por quanto tempo, quantas horas registrou e o que está em andamento. Começou como ferramenta interna e virou uma plataforma que várias empresas usam, cada uma com a própria identidade.']
      },
      {
        titulo: 'O que ele faz',
        itens: [
          'Alocação de profissionais em projetos e clientes, por período.',
          'Apontamento de horas, com exportação para planilha.',
          'Quadros de tarefas no estilo Kanban, com acesso definido pelas alocações.',
          'Feedbacks, períodos de descanso e histórico dos profissionais.',
          'Login com autenticação em dois fatores e códigos de recuperação.'
        ]
      },
      {
        titulo: 'O desafio: várias marcas, um só sistema',
        paragrafos: ['Em vez de manter uma cópia para cada empresa, o sistema reconhece a marca pelo endereço acessado. A partir daí mudam logo, cores, textos, e-mails e recursos disponíveis, e cada empresa enxerga apenas os próprios dados.']
      },
      {
        titulo: 'Como foi construído',
        paragrafos: ['A interface usa React, Vite e Redux Toolkit. A API é em .NET 8 com PostgreSQL, e a infraestrutura usa Docker, GitHub Actions e AWS.']
      }
    ]
  }
];
