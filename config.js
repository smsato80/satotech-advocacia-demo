/* ============================================================
   SATOTECH — TEMPLATE ADVOCACIA PREMIUM (ST-ADV-001)
   ARQUIVO CENTRAL DE CONFIGURACAO
   Para personalizar o site de um novo cliente, edite SOMENTE
   este arquivo e substitua as imagens da pasta assets/.
   Nenhum outro arquivo precisa ser alterado.
   ============================================================ */
window.SITE_CONFIG = {
  // Profissional
  nomeCompleto: "Isabela Carvalho Nogueira",
  nomeMarca: "Isabela Nogueira",
  marcaCompleta: "Isabela Nogueira Advocacia",
  oabTexto: "OAB/SP · registro demonstrativo",
  oabCurto: "OAB/SP demonstrativa",

  // Contato (na demonstracao, os botoes apenas simulam)
  telefoneExibicao: "(00) 00000-0000",
  whatsappNumero: "",              // somente numeros, ex.: "5511999999999"
  email: "contato@advocacia.example",
  cidade: "São Paulo",
  uf: "SP",
  endereco: "",                    // opcional, ex.: "Av. Paulista, 1000 — São Paulo, SP"
  redesSociais: { instagram: "", linkedin: "" },

  // Fotografia profissional autorizada (caminho em assets/ ou "")
  fotoProfissional: "",

  // Areas de atuacao (ordem de exibicao)
  areas: [
    { titulo: "Direito Civil",      descricao: "Relações civis, contratos, obrigações e questões patrimoniais." },
    { titulo: "Direito de Família", descricao: "Divórcio, guarda, alimentos e demais relações familiares." },
    { titulo: "Direito Criminal",   descricao: "Questões relacionadas à defesa, procedimentos e processos criminais." },
    { titulo: "Direito do Trabalho",descricao: "Relações de trabalho, direitos e obrigações trabalhistas." }
  ],

  // Identidade visual (variaveis aplicadas ao CSS)
  cores: {
    verdeProfundo: "#18342b",
    verdeEscuro:   "#142c25",
    dourado:       "#98713b",
    marfim:        "#f8f5ef",
    tinta:         "#18342b"
  },

  // SEO e compartilhamento
  seo: {
    titulo: "Isabela Nogueira — Advocacia em São Paulo · Demonstração SatoTech",
    descricao: "Isabela Carvalho Nogueira, advogada em São Paulo. Direito de Família, Direito Civil, Direito Criminal e Direito Trabalhista. Página demonstrativa da SatoTech com dados fictícios."
  },

  // Modo demonstracao: true = botoes de contato apenas simulam
  demonstracao: true
};
