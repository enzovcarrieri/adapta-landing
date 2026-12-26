const NBSP = '\u00a0';
const CURTAS = /(^|[\s\u00a0])(a|à|às|o|as|os|e|é|em|um|uma|de|do|da|dos|das|no|na|com|por|que|se|ou)\s+(?=\S)/gi;

/**
 * Tipografia fina na build: nenhuma viúva (as duas últimas palavras andam
 * juntas) e, com `artigos`, nenhuma preposição solta no fim da linha.
 */
export function tipo(texto: string, artigos = false): string {
  let t = texto.trim().replace(/[ \n\t]+/g, ' ');
  if (artigos) t = t.replace(CURTAS, `$1$2${NBSP}`);
  const i = t.lastIndexOf(' ');
  // se o fim já está colado, ou se o par é longo demais para colunas estreitas, deixa como está
  if (i > 0 && !t.slice(i).includes(NBSP) && t.length - t.lastIndexOf(' ', i - 1) < 26) t = t.slice(0, i) + NBSP + t.slice(i + 1);
  return t;
}

/** Mantém o rastreamento de campanha que a home atual já usa. */
export function utm(url: string, onde: string): string {
  const u = new URL(url);
  u.searchParams.set('utm_campaign', `home_adapta_${onde}`);
  return u.toString();
}
