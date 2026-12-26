/**
 * Olho do camaleão: anéis facetados cujo centro escorrega até a pupila.
 * O mesmo cálculo gera o SVG na build e o movimento no navegador.
 */
export const LADOS = 12;
export const ORBITA = { x: 1345.5, y: 200 };
export const REPOUSO = { x: 9, y: -19 };
const ANEIS = [
  { rx: 114.5, ry: 117.5, k: 0 },
  { rx: 99, ry: 101, k: 0.12 },
  { rx: 78, ry: 78, k: 0.45 },
  { rx: 62, ry: 63, k: 0.72 },
  { rx: 34, ry: 34, k: 1 },
];

export function olhar(dx: number, dy: number) {
  const pontos = ANEIS.map(({ rx, ry, k }) =>
    Array.from({ length: LADOS }, (_, i) => {
      const a = (i / LADOS) * Math.PI * 2;
      return [ORBITA.x + dx * k + rx * Math.cos(a), ORBITA.y + dy * k + ry * Math.sin(a)].map((v) => v.toFixed(1)).join(' ');
    }),
  );
  const facetas: string[] = [];
  for (let r = 0; r < ANEIS.length - 1; r++)
    for (let i = 0; i < LADOS; i++) {
      const j = (i + 1) % LADOS;
      facetas.push(`M${pontos[r][i]}L${pontos[r][j]}L${pontos[r + 1][j]}L${pontos[r + 1][i]}Z`);
    }
  return { facetas, pupila: `M${pontos.at(-1)!.join('L')}Z` };
}
