import type { ImageMetadata } from 'astro';

const img = (m: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(m).map(([k, v]) => [k.split('/').pop()!.replace(/\.\w+$/, ''), v.default]));

const clientesImg = img(import.meta.glob<{ default: ImageMetadata }>('../assets/clientes/*.png', { eager: true }));
const casesImg = img(import.meta.glob<{ default: ImageMetadata }>('../assets/cases/*.jpg', { eager: true }));
const pessoasImg = img(import.meta.glob<{ default: ImageMetadata }>('../assets/pessoas/*.jpg', { eager: true }));

export const produtos = [
  { id: 'one', nome: 'ONE27', curto: 'Todas as melhores IAs em um só lugar', url: 'https://adapta.org/home-one' },
  { id: 'maestro', nome: 'Maestro', curto: 'O funcionário de IA que executa o seu trabalho', url: 'https://maestro.adapta.org/' },
  { id: 'skip', nome: 'Skip', curto: 'Crie sistemas sob medida só com prompts', url: 'https://skip.it/' },
  { id: 'labs', nome: 'Labs', curto: 'Implementação de IA para empresas', url: 'https://labs.adapta.org/' },
] as const;

export const menu = [
  { nome: 'ONE27', url: 'https://adapta.org/home-one' },
  { nome: 'Maestro', url: 'https://maestro.adapta.org/' },
  { nome: 'Skip', url: 'https://skip.it/' },
  { nome: 'Labs', url: 'https://labs.adapta.org/' },
  { nome: 'Empresas', url: 'https://adapta.org/empresas' },
  { nome: 'Cases', url: 'https://adapta.org/cases' },
];

export const entrar = 'https://agent.adapta.one/';

// h: altura óptica em rem, para os logos terem o mesmo peso visual
export const clientes = [
  { id: 'dominos', nome: "Domino's", h: 1.7 },
  { id: 'tecmundo', nome: 'TecMundo', h: 1.45 },
  { id: 'wepink', nome: 'Wepink', h: 1.6 },
  { id: 'totvs', nome: 'TOTVS', h: 1.65 },
  { id: 'sebrae', nome: 'Sebrae', h: 2.5 },
  { id: 'unimed', nome: 'Unimed', h: 1.4 },
  { id: 'bodytech', nome: 'Bodytech', h: 2 },
  { id: 'italac', nome: 'Italac', h: 2.35 },
  { id: 'fgv', nome: 'FGV', h: 1.35 },
  { id: 'petrobras', nome: 'Petrobras', h: 1.5 },
  { id: 'sicoob', nome: 'Sicoob', h: 1.55 },
  { id: 'cobasi', nome: 'Cobasi', h: 1.9 },
  { id: 'eduzz', nome: 'Eduzz', h: 1.95 },
].map((c) => ({ ...c, img: clientesImg[c.id] }));

export const cases = [
  { id: 'via-sudeste', nome: 'Via Sudeste', valor: 'R$ 70 mil', texto: 'economizados por mês, com sinistros resolvidos mais rápido' },
  { id: 'fricon', nome: 'Fricon', valor: 'Na hora', texto: 'para ver o estoque, que na planilha só aparecia 3 dias depois' },
  { id: 'infoagua', nome: 'Infoágua', valor: '+30%', texto: 'de crescimento com a mesma equipe e 3 softwares unificados' },
  { id: 'grupo-alianca', nome: 'Grupo Aliança', valor: 'CRM próprio', texto: 'e dashboards com IA no lugar de um ERP engessado' },
  { id: 'e3-brasil', nome: 'E3 Brasil', valor: '10 minutos', texto: 'para roteirizar os técnicos, tarefa que levava 4 horas' },
  { id: 'seco-ambiental', nome: 'Seco Ambiental', valor: '30 minutos', texto: 'para analisar uma licitação, trabalho que levava 3 horas' },
].map((c) => ({ ...c, img: casesImg[c.id], url: `https://adapta.org/cases/${c.id}` }));

export const depoimentos = [
  { id: 'flavio-augusto', nome: 'Flávio Augusto', papel: 'Empresário, investidor, bilionário e escritor', fala: 'A Adapta mudou como eu trabalho. Eu sinto que hoje tenho um sócio, um mentor, me ajudando em todas as partes do meu trabalho e nas minhas empresas.' },
  { id: 'rafael-ferri', nome: 'Rafael Ferri', papel: 'Empresário e apresentador', fala: 'Na Adapta eu tenho todas as premium juntas em um só lugar, sem pagar uma por uma.' },
  { id: 'paulo-muzy', nome: 'Paulo Muzy', papel: 'Médico e empresário', fala: 'Com o Skip consegui criar um aplicativo para meu consultório que responde pacientes, marca retornos e controla minha agenda, sem digitar uma linha de código.' },
  { id: 'villela', nome: 'Villela', papel: 'Comediante e apresentador', fala: 'Com a Adapta eu deleguei as tarefas repetitivas e a IA segue trabalhando por mim quando não estou na frente do computador. Parei de usar só o ChatGPT.' },
  { id: 'renato-cariani', nome: 'Renato Cariani', papel: 'Empresário e influenciador', fala: 'A Adapta mudou meu jeito de operar. Antes eu escolhia a ferramenta pelo que eu tinha assinado. Hoje eu escolho pelo que a tarefa pede.' },
  { id: 'igor-3k', nome: 'Igor 3K', papel: 'Empresário e apresentador do Flow', fala: 'A Adapta transformou meu trabalho. Eu assinava o ChatGPT, Claude e Gemini. Agora resolvo tudo só com a Adapta e meu resultado foi da água pro vinho.' },
].map((d) => ({ ...d, img: pessoasImg[d.id] }));

export const rodape = [
  { titulo: 'Produtos', links: [
    ['ONE27', 'https://adapta.org/home-one'], ['Maestro', 'https://maestro.adapta.org/'], ['Skip', 'https://skip.it/'], ['Implementação de IA', 'https://labs.adapta.org/'], ['ONE27 para empresas', 'https://adapta.org/empresas'], ['Maestro para empresas', 'https://maestro.adapta.org/empresas'],
  ] },
  { titulo: 'Adapta', links: [
    ['Planos', 'https://adapta.org/planos-adapta-one'], ['Carreiras', 'https://adapta.org/carreiras'], ['Parcerias', 'https://adapta.org/parcerias'], ['Privacidade', 'https://adapta.org/politicas'], ['Termos de uso', 'https://adapta.org/termos-de-uso'],
  ] },
  { titulo: 'Recursos', links: [
    ['Cases de sucesso', 'https://adapta.org/cases'], ['Blog', 'https://adapta.org/blog'], ['Notícias', 'https://adapta.org/news'], ['Cursos', 'https://adapta.org/cursos'], ['YouTube', 'https://www.youtube.com/@maxrpeters'], ['Instagram', 'https://www.instagram.com/adapta_org/'],
  ] },
  { titulo: 'Fale conosco', links: [
    ['Central de Ajuda', 'https://ajuda.adapta.org/'], ['Central de Segurança', 'https://adapta.org/validador'],
  ] },
] as { titulo: string; links: [string, string][] }[];
