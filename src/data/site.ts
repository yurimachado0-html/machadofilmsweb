// =============================================================
//  Conteúdo do site da Machado Films
//  Tudo o que muda com frequência fica aqui: contato, trabalhos,
//  serviços, reels e clientes. Os componentes só leem daqui.
// =============================================================

// Só dígitos: 55 (Brasil) + DDD + número
export const WHATSAPP_NUMBER = '5555999416479';
export const WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Machado Films e quero solicitar um orçamento.';
export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/machadofilms/';

export const CITY = 'Ijuí e região · RS';

// Dados da empresa para o Google (dados estruturados / perfil local).
// Mantenha IGUAL ao Google Perfil da Empresa e ao Instagram (nome, cidade, telefone).
export const BUSINESS = {
  name: 'Machado Films',
  legalName: 'Machado Films',
  description:
    'Produtora de vídeo em Ijuí, RS. Vídeos institucionais, aftermovies, reels e conteúdo para empresas, marcas e criadores, com roteiro, direção e acabamento cinematográfico.',
  city: 'Ijuí',
  region: 'RS',
  country: 'BR',
  // Cidades atendidas
  areaServed: ['Ijuí', 'Santo Ângelo', 'Catuípe', 'Cruz Alta', 'Santo Augusto', 'Ajuricaba'] as string[],
  founder: 'Yuri Machado',
  cnpj: '67.146.337/0001-82',
};
export const hasRealWhatsapp = /^55\d{10,11}$/.test(WHATSAPP_NUMBER);
export const hasRealInstagram = /instagram\.com\/[A-Za-z0-9_.]+/.test(INSTAGRAM_URL);

export const faq = [
  {
    q: 'A Machado Films atende só em Ijuí?',
    a: 'A produtora fica em Ijuí, no Rio Grande do Sul, e atende toda a região, como Santo Ângelo, Catuípe, Cruz Alta, Santo Augusto e Ajuricaba. Fale pelo WhatsApp para confirmar a disponibilidade para a sua cidade e a data do seu projeto.',
  },
  {
    q: 'Quanto custa um vídeo institucional?',
    a: 'Cada vídeo é orçado sob medida, conforme o roteiro, os dias de gravação, os equipamentos e o tempo de edição. Conte sua ideia pelo WhatsApp e receba um orçamento detalhado, com tudo o que está incluso.',
  },
  {
    q: 'Vocês fazem reels e conteúdo para Instagram?',
    a: 'Sim. A Machado Films produz reels e vídeos verticais pensados para o feed, com gancho forte, edição dinâmica e a identidade visual da sua marca.',
  },
  {
    q: 'Vocês filmam eventos?',
    a: 'Sim. Fazemos a cobertura do seu evento e entregamos um aftermovie com ritmo, trilha e os melhores momentos, além de cortes curtos para as redes sociais.',
  },
  {
    q: 'Como funciona a aprovação do vídeo?',
    a: 'Depois da gravação, você recebe os cortes para aprovar e pedir ajustes. A versão final só é entregue depois da sua aprovação.',
  },
];

// Showreel do topo. Quando tiver o vídeo no Vimeo, cole o ID aqui
// (ex.: 'https://vimeo.com/123456789' → '123456789').
export const SHOWREEL_VIMEO_ID = '';

// Vídeos do carrossel (todos verticais, do Vimeo). Para trocar: id = número do link vimeo.com/<id>
// thumb = capa do Vimeo (pode deixar vazio que o site mostra um fundo escuro).
const vthumb = (code: string) => `https://i.vimeocdn.com/video/${code}-d_640`;
export const works = [
  { title: 'PPI', tag: 'REEL', id: '1238519651', thumb: vthumb('2215697291-606c0f669e4526c1affd886fe85d9a24c07f86e9c074b3d6c97aa302a08d5509') },
  { title: 'Dr Trainning', tag: 'REEL', id: '1238519648', thumb: vthumb('2215697180-7c4f4291644b06fc042c552e359cc2272ad716d4b9748b9e8e971a6c14950f8b') },
  { title: 'L&V', tag: 'STORIES', id: '1234224765', thumb: vthumb('2210128887-5d45820dc5c9055fb3664ad6eff10951459d5d0eaf3d15a2030620056ec95097') },
  { title: 'Wow Criativa', tag: 'REEL', id: '1194553512', thumb: vthumb('2160233888-9d76dd4eade74715881b998049c22bc1665a7332c10dd32d30895224057486e2') },
  { title: 'Machado Films', tag: 'REEL', id: '1221659169', thumb: vthumb('2194420651-be60ea4cdd189d7a26e3560d4dd48831b2a807a107a06c1d3d630bf5fabd5e71') },
  { title: 'Pede Pro Isaac', tag: 'REEL', id: '1194553688', thumb: vthumb('2160233880-ed93693eedb1d1947e71eb98b62fa4e6c03d7a051551cab8858688d5a501fd7e') },
];

export const services = [
  {
    title: 'Institucionais',
    text: 'A história da sua empresa contada com roteiro, direção e estética de cinema — para o site, apresentações e redes.',
    meta: 'Roteiro · Captação · Edição · Cor',
    icon: 'M3 7h13v10H3zM16 10l5-3v10l-5-3',
  },
  {
    title: 'Aftermovies',
    text: 'A energia do seu evento condensada em poucos minutos, com ritmo, trilha e momentos que as pessoas vão querer reviver.',
    meta: 'Cobertura · Montagem · Trilha',
    icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  },
  {
    title: 'Reels e conteúdo',
    text: 'Vídeos verticais pensados para o feed: gancho forte, edição dinâmica e identidade visual da sua marca.',
    meta: '9:16 · Legendas · Motion',
    icon: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2',
  },
];

export const steps = [
  { name: 'Roteiro', code: 'MF-101', title: 'Briefing e ideia', text: 'Entendo seu objetivo e transformo em uma história.', pill: 'Planejamento', color: '#7a7a7a' },
  { name: 'Captação', code: 'MF-102', title: 'Dia de gravação', text: 'Direção, luz e câmera com olhar cinematográfico.', pill: 'Em produção', color: '#e0b84a' },
  { name: 'Edição', code: 'MF-103', title: 'Montagem e cor', text: 'Cortes, trilha e colorização. Você aprova cada versão.', pill: 'Em aprovação', color: '#5aa9e6' },
  { name: 'Entrega', code: 'MF-104', title: 'Pronto para publicar', text: 'Arquivos finais em todos os formatos que você precisa.', pill: 'Entregue', color: '#A2CA44' },
];

// Reels em destaque (seção "Feitos para o feed")
export const reels = [
  { vimeoId: '1238514892', label: 'Isaac', tag: 'REEL 01', tone: 'lime', thumb: vthumb('2215690687-573cbcddd3dea9234bc9248e1cbbd31905192061b3e6a1b9a5d1f29c50f90391') },
  { vimeoId: '1234221640', label: 'Isaac', tag: 'REEL 02', tone: 'amber', thumb: vthumb('2210124809-022df67aaefc634795ab54fd6ed966c22ff0c79b8fd16206da6e24cf142f94ac') },
  { vimeoId: '1238519652', label: 'Marbo Engenharia', tag: 'REEL 03', tone: 'blue', thumb: vthumb('2215697198-c4067cbd85e76fc209503a0638b24d8e27fc11888b4414d95cacbef1b7be38fc') },
];

export const vimeoPlayer = (id: string, autoplay = true) =>
  `https://player.vimeo.com/video/${id}?${autoplay ? 'autoplay=1&' : ''}title=0&byline=0&portrait=0&dnt=1`;

// Logos de clientes: coloque os arquivos em /public/clientes/ e liste aqui
// ex.: { name: 'Empresa X', src: '/clientes/empresa-x.png' }
export const clients: { name: string; src?: string }[] = [
  { name: 'Cliente' }, { name: 'Cliente' }, { name: 'Cliente' },
  { name: 'Cliente' }, { name: 'Cliente' }, { name: 'Cliente' },
];
