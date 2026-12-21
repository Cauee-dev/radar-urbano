// DADOS 100% FICTÍCIOS — criados apenas para demonstração no hackathon.
// Posições aproximadas em Volta Redonda, sem relação com ocorrências reais.
// tipo: "atencao" | "seguro"  |  periodo: "dia" | "noite" | "ambos"  |  noturno: alerta que se destaca à noite
const PONTOS = [
  { id: 1, tipo: "atencao", nome: "Rua com iluminação precária", icone: "💡", lat: -22.5189, lng: -44.1121, periodo: "noite", noturno: true,
    desc: "Vários postes sem funcionar neste trecho. Prefira outro caminho depois do anoitecer.", horario: "Mais crítico das 18h às 5h" },
  { id: 2, tipo: "atencao", nome: "Área isolada à noite", icone: "🌑", lat: -22.5302, lng: -44.1068, periodo: "noite", noturno: true,
    desc: "Terreno amplo com pouco movimento e poucas casas ao redor depois que o comércio fecha.", horario: "Evite sozinho depois das 20h" },
  { id: 3, tipo: "atencao", nome: "Risco de furto de celular", icone: "📱", lat: -22.5226, lng: -44.1035, periodo: "ambos", noturno: false,
    desc: "Calçada estreita e muito movimentada, comum para furtos rápidos. Mantenha o celular guardado.", horario: "Horários de pico" },
  { id: 4, tipo: "atencao", nome: "Risco de assalto no entorno", icone: "⚠️", lat: -22.5141, lng: -44.0989, periodo: "noite", noturno: true,
    desc: "Ruas laterais com pouco fluxo à noite. Evite caminhar com objetos de valor à mostra.", horario: "Noite e madrugada" },
  { id: 5, tipo: "atencao", nome: "Ponto de alagamento", icone: "🌧️", lat: -22.5268, lng: -44.1152, periodo: "dia", noturno: false,
    desc: "Acumula água em dias de chuva forte e pode dificultar a passagem de pedestres e veículos.", horario: "Em dias de chuva" },
  { id: 6, tipo: "atencao", nome: "Passagem sob viaduto", icone: "🚧", lat: -22.5345, lng: -44.1011, periodo: "noite", noturno: true,
    desc: "Trecho escuro e com pouca visibilidade. Se possível, atravesse pela via principal.", horario: "Depois do pôr do sol" },
  { id: 7, tipo: "seguro", nome: "Posto policial (exemplo)", icone: "🚓", lat: -22.5214, lng: -44.1058, periodo: "ambos", noturno: false,
    desc: "Ponto de apoio genérico com presença policial. Em emergência, ligue 190.", horario: "Funcionamento 24h (fictício)" },
  { id: 8, tipo: "seguro", nome: "Hospital (exemplo)", icone: "🏥", lat: -22.5172, lng: -44.1094, periodo: "ambos", noturno: false,
    desc: "Unidade de saúde genérica com atendimento de urgência. Em emergência, ligue 192 (SAMU).", horario: "Atendimento 24h (fictício)" },
  { id: 9, tipo: "seguro", nome: "Ponto de ônibus movimentado", icone: "🚌", lat: -22.5248, lng: -44.1019, periodo: "ambos", noturno: false,
    desc: "Grande fluxo de pessoas e boa visibilidade. Bom local para esperar o transporte.", horario: "Movimentado o dia todo" },
  { id: 10, tipo: "seguro", nome: "Área comercial bem iluminada", icone: "🏪", lat: -22.5236, lng: -44.1092, periodo: "ambos", noturno: false,
    desc: "Lojas, bares e restaurantes abertos até mais tarde, com iluminação reforçada e câmeras.", horario: "Movimento até cerca de 22h" },
  { id: 11, tipo: "seguro", nome: "Posto policial (exemplo)", icone: "🚓", lat: -22.5120, lng: -44.1040, periodo: "ambos", noturno: false,
    desc: "Base de apoio genérica na região norte, com ronda frequente.", horario: "Funcionamento 24h (fictício)" },
  { id: 12, tipo: "seguro", nome: "Praça iluminada e movimentada", icone: "🌳", lat: -22.5281, lng: -44.1000, periodo: "ambos", noturno: false,
    desc: "Praça com bom fluxo de pessoas, iluminação completa e bancos. Boa opção para encontros.", horario: "Boa ocupação até a noite" }
];