const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export default {
  home: 'Páme, ir para a página inicial',
  help: 'Ajuda',
  compare: 'Comparação',
  install: 'Instalar pelo Google Play',
  sources: 'Fontes',
  date: (iso) => {
    const [year, month, day] = iso.split('-').map(Number);
    return `${day} de ${MONTHS[month - 1]} de ${year}`;
  },
  versus: (name) => `Páme ou ${name}`,
  better: (name) => `O que o ${name} faz melhor`,
  move: (name) => `Como sair do ${name}`,
  moveMore:
    'Depois abra os ajustes do Páme, toque em <strong>Importar</strong> em <strong>Dados</strong> e escolha o arquivo. <a href="%home%help/import-export/">Importação passo a passo</a>',
  checked: (name, date) =>
    `O Páme é o nosso app. Os dados sobre o ${name} vêm das páginas e das lojas do próprio app, consultadas em ${date}. Não testamos o app por conta própria.`,
  prices: 'Os preços são da App Store dos EUA e mudam conforme o país.',
  rows: {
    price: 'Preço',
    limits: 'Limites da versão gratuita',
    devices: 'Aparelhos',
    plans: 'Planos prontos',
    next: 'Calcula a próxima carga',
    plates: 'Calculadora de anilhas',
    account: 'Conta',
    export: 'Exportação',
  },
  cells: {
    pame: {
      price: 'Grátis',
      limits: 'Hoje nenhum. Extras como a sincronização podem custar dinheiro no futuro.',
      devices: 'Android, navegador',
      plans: '9 do Páme e 6 conhecidos',
      next: 'Sim, pela regra do seu plano',
      plates: 'Sim',
      account: 'Não precisa',
      export: 'Arquivo de backup (.pame), sem CSV',
    },
    strong: {
      price: 'Grátis, PRO por {month} ao mês ou {year} ao ano',
      limits: '{routines} modelos de treino, nem todos os gráficos',
      devices: 'iPhone, Android, Apple Watch, Wear OS',
      plans: 'Alguns modelos de exemplo',
      next: 'A ajuda não menciona',
      plates: 'Só no PRO',
      account: 'Obrigatória',
      export: 'CSV',
    },
    hevy: {
      price: 'Grátis, Pro por {month} ao mês, {year} ao ano ou {lifetime} uma única vez',
      limits: '{routines} rotinas, {exercises} exercícios próprios, {months} meses de estatísticas',
      devices: 'iPhone, iPad, Android, Apple Watch, Wear OS, navegador',
      plans: 'Biblioteca de rotinas e programas',
      next: 'Só no Pro, nos programas do Hevy Trainer',
      plates: 'Sim',
      account: 'Obrigatória',
      export: 'CSV',
    },
    fitnotes: {
      price: 'Grátis',
      limits: 'Mais tipos de exercício e unidades por exercício exigem o app pago Supporter',
      devices: 'Android',
      plans: 'Nenhum mencionado, você monta as rotinas',
      next: 'A ajuda não menciona',
      plates: 'Sim',
      account: 'Não precisa',
      export: 'CSV e arquivo de backup',
    },
    boostcamp: {
      price: 'Grátis, Pro por {month} ao mês ou {year} ao ano',
      limits: '{plates} usos da calculadora de anilhas, sem Auto Progression',
      devices: 'iPhone, iPad, Android, Apple Watch, editor de programas no navegador',
      plans: 'Mais de {programs}, {coach} deles gratuitos e de treinadores',
      next: 'Só no Pro (Auto Progression)',
      plates: '{plates} usos grátis, sem limite no Pro',
      account: 'Obrigatória',
      export: 'Sem função de exportação, CSV por e-mail a pedido',
    },
  },
  hub: {
    title: 'Páme comparado com Strong, Hevy, FitNotes e Boostcamp',
    description:
      'Páme, Strong, Hevy, FitNotes e Boostcamp lado a lado: preço, limites grátis, aparelhos, planos, progressão, conta e exportação.',
    h1: 'Comparação de apps de treino',
    missing: 'O que o Páme não tem',
    missingText:
      'Não há app para iPhone nem para relógio, e também faltam sincronização entre aparelhos, comunidade e exportação em CSV. Se você precisa de algo disso, outro app da tabela combina mais com você.',
    checked: (date) =>
      `O Páme é o nosso app. Os dados sobre os outros vêm das páginas e das lojas de cada um, consultadas em ${date}. Não testamos esses apps por conta própria. Os links estão em cada comparação.`,
  },
  pages: {
    strong: {
      title: 'Páme ou Strong: dois apps de treino comparados',
      description:
        'O Strong roda no iPhone e no relógio e exporta CSV. O Páme é grátis, não pede conta e calcula a próxima carga. Preços e limites.',
      takePame: 'O Páme combina com você se treina com um Android e quer que o app calcule a próxima carga.',
      takeOther: 'O Strong combina com você se usa iPhone ou relógio, ou se quer os treinos em vários aparelhos.',
      other: [
        'Roda no iPhone, no Apple Watch e no Wear OS. O Páme não tem app para nenhum deles.',
        'Sua conta mantém os treinos sincronizados entre aparelhos. O Páme não sincroniza.',
        'Exporta os treinos em CSV para abrir em uma planilha. O Páme só cria o próprio arquivo de backup.',
      ],
      pame: [
        'Calcula a carga e as repetições do próximo treino pela regra do seu plano. Não encontramos essa função na ajuda do Strong.',
        'Você salva quantos planos quiser. A versão gratuita do Strong vai até {routines} modelos de treino.',
        'A calculadora de anilhas e a de aquecimento são grátis. No Strong, as duas fazem parte do PRO.',
        'Você começa sem criar conta.',
      ],
      move: 'No Strong para Android, abra os ajustes e toque em <strong>Export Data</strong>.',
    },
    hevy: {
      title: 'Páme ou Hevy: limites grátis, planos e progressão',
      description:
        'O Hevy tem comunidade e apps para relógio e iPhone. O Páme calcula a próxima carga de graça e sem conta. Comparação com fontes.',
      takePame: 'O Páme combina com você se segue um plano e quer aumentar as cargas sem assinatura.',
      takeOther: 'O Hevy combina com você se quer treinar junto com amigos, ou se usa iPhone ou relógio.',
      other: [
        'Você pode seguir amigos, copiar as rotinas deles e se comparar em rankings. O Páme não tem comunidade.',
        'Roda no iPhone, no iPad, no Apple Watch e no Wear OS. O Páme não tem app para nenhum deles.',
        'Os treinos ficam na sua conta, então você os vê em todos os aparelhos.',
        'Exporta treinos e medidas em CSV.',
      ],
      pame: [
        'Calcula a próxima carga de graça, também nos seus próprios planos. O Hevy só faz isso nos programas do Hevy Trainer, que faz parte do Pro.',
        'Você salva quantos planos e exercícios próprios quiser. A versão gratuita do Hevy vai até {routines} rotinas e {exercises} exercícios próprios.',
        'As estatísticas voltam até o seu primeiro treino. A versão gratuita do Hevy mostra {months} meses.',
        'Você começa sem criar conta.',
      ],
      move: 'No Hevy, abra <strong>Profile</strong> e depois <strong>Settings</strong>, <strong>Export &amp; Import Data</strong>, <strong>Export Data</strong> e <strong>Export Workouts</strong>.',
    },
    fitnotes: {
      title: 'Páme ou FitNotes: dois apps grátis para Android',
      description:
        'Os dois são grátis, sem anúncios e sem conta. O FitNotes exporta CSV, o Páme traz planos de treino e calcula a próxima carga.',
      takePame: 'O Páme combina com você se quer um plano que diga a carga do próximo treino.',
      takeOther: 'O FitNotes combina com você se planeja por conta própria e quer um diário simples.',
      other: [
        'Exporta os treinos em CSV para abrir em uma planilha. O Páme só cria o próprio arquivo de backup.',
        'Pode salvar um backup no Google Drive depois de cada treino. No Páme, você mesmo cria o backup ou usa o backup do Android.',
        'Tem calculadoras separadas para a sua carga máxima (1RM) e para séries por porcentagem.',
      ],
      pame: [
        'Calcula a carga e as repetições do próximo treino pela regra do seu plano. Não encontramos essa função na ajuda do FitNotes.',
        'Traz 15 planos, e três dos nossos dispensam a barra. No FitNotes, você monta as rotinas.',
        'Uma figura 3D animada mostra a execução de mais de 400 exercícios.',
        'Também roda no navegador, onde os treinos ficam separados dos que estão no celular.',
      ],
      move: 'No FitNotes, abra os ajustes e toque em <strong>Spreadsheet Export</strong>. Escolha os dados de treino e salve o arquivo CSV.',
    },
    boostcamp: {
      title: 'Páme ou Boostcamp: programas e progressão comparados',
      description:
        'O Boostcamp tem mais de 14.000 programas. O Páme tem 15 e calcula a próxima carga de graça e sem conta. Preços e limites.',
      takePame: 'O Páme combina com você se poucos planos bastam e você quer progressão automática de graça.',
      takeOther: 'O Boostcamp combina com você se quer escolher entre muitos programas, inclusive de treinadores.',
      other: [
        'A biblioteca tem mais de {programs} programas, e {coach} programas de treinadores são grátis. O Páme tem 15 planos.',
        'Roda no iPhone, no iPad e no Apple Watch. O Páme não tem app para nenhum deles.',
        'Você pode montar programas no computador e treinar com eles no celular. No Páme, você passa um plano de um aparelho para outro como arquivo.',
      ],
      pame: [
        'Calcula a próxima carga de graça. No Boostcamp, o Auto Progression faz parte do Pro.',
        'A calculadora de anilhas não tem limite. A versão gratuita do Boostcamp inclui {plates} usos.',
        'Você começa sem criar conta.',
        'O app tem seis idiomas, inclusive português. Para o Boostcamp, a App Store indica só inglês.',
      ],
      move: 'O Boostcamp não tem função de exportação. Você pode pedir seus dados por e-mail, foi assim que conseguimos os nossos. Você recebe um arquivo CSV que só traz os treinos. A extensão de navegador não oficial “Boostcamp Exporter” gera um arquivo JSON que também inclui o plano atual e as séries de aquecimento.',
    },
  },
  gzclp: {
    title: 'GZCLP: séries, etapas e o que fazer quando você falha',
    description:
      'Como o GZCLP funciona: T1, T2 e T3, quatro treinos alternados, quando a carga sobe e qual etapa vem depois de uma falha.',
    h1: 'GZCLP explicado',
    body: [
      'O GZCLP é um programa para iniciantes criado por Cody LeFever. Cada treino tem um exercício pesado (T1), um com carga média (T2) e um leve (T3).',
      '# Séries e repetições',
      [
        ['Etapa', 'T1', 'T2', 'T3'],
        ['1', '5×3+', '3×10', '3×15+'],
        ['2', '6×2+', '3×8', 'não há'],
        ['3', '10×1+', '3×6', 'não há'],
      ],
      '5×3 quer dizer cinco séries de três repetições. O sinal de mais indica que, na última série, você faz o máximo de repetições bem feitas que conseguir.',
      '# Os quatro treinos',
      [
        ['Treino', 'T1', 'T2', 'T3'],
        ['A1', 'Agachamento', 'Supino reto', 'Puxada frontal'],
        ['B1', 'Desenvolvimento', 'Levantamento terra', 'Remada com halteres'],
        ['A2', 'Supino reto', 'Agachamento', 'Puxada frontal'],
        ['B2', 'Levantamento terra', 'Desenvolvimento', 'Remada com halteres'],
      ],
      'Com três dias por semana, você faz A1, B1 e A2 na primeira semana e continua com B2 na segunda. Com quatro dias, faz cada treino uma vez por semana.',
      '# Quando a carga sobe',
      'Se você completa todas as repetições do T1 ou do T2, na próxima vez entram 2,5 kg no supino e no desenvolvimento, e 5 kg no agachamento e no levantamento terra. No T3, a carga sobe quando você chega a 25 repetições na última série.',
      '# Quando faltam repetições',
      'A carga se mantém e você passa para a próxima etapa. No Páme, com o agachamento como T1, fica assim:',
      [
        ['Carga', 'Etapa', 'Resultado', 'Próxima vez'],
        ['100 kg', '5×3+', 'conseguiu', '105 kg, 5×3+'],
        ['105 kg', '5×3+', 'falhou', '105 kg, 6×2+'],
        ['105 kg', '6×2+', 'falhou', '105 kg, 10×1+'],
        ['105 kg', '10×1+', 'falhou', '95 kg, 5×3+'],
      ],
      'No T2, depois de falhar em 3×6 você volta para 3×10. O Páme pega a sua última carga de 3×10 e soma 5 kg, ou 7,5 kg no agachamento e no levantamento terra.',
      'Você pode simular seus próprios acertos e falhas na <a href="%home%#progression">demonstração da página inicial</a>.',
      '# GZCLP no Páme',
      'O Páme traz o GZCLP para três e para quatro dias. Você informa as cargas iniciais no primeiro treino. Depois disso, o app aumenta a carga, muda de etapa após uma falha e mostra as anilhas de cada lado.',
      'Duas coisas são diferentes do original. O Páme soma as repetições de todas as séries, então uma última série forte compensa uma fraca. E depois de falhar em 10×1+, Cody LeFever pede um teste do novo máximo para cinco repetições e um recomeço com 85% dele. O Páme pula o teste e tira 10%. O plano do app é uma versão não oficial.',
      'Em novembro de 2026, o Liftosaur, que também é um app de treino, testou o GZCLP em 19 apps. Três deles mudaram de etapa sozinhos depois de uma série falhada. O Páme não estava nesse teste, mas também faz isso.',
      'Outros programas: <a href="%home%nsuns/">nSuns LP</a> e <a href="%home%ppl/">PPL</a>',
      '<a href="%home%help/plans/">Todos os planos do Páme</a>',
    ],
  },
};
