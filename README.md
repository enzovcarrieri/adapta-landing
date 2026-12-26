# Adapta, nova home

Estudo de redesenho da home de adapta.org em Astro 7, para processo seletivo.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:4321
npm run build    # gera o site estático em dist/
```

## Onde mexer

- `src/data/site.ts`: todo o conteúdo (produtos, clientes, cases, depoimentos, rodapé)
- `src/styles/global.css`: cores, tipografia e espaçamentos
- `src/components/`: uma seção por arquivo
- `src/data/camaleao.json`: malha vetorial do camaleão (182 facetas, 264 traços)
- `src/lib/texto.ts`: controle de viúvas e parâmetros de campanha

A página sai com `noindex` para não competir com adapta.org nos buscadores. Para publicar de verdade, remova a tag em `src/layouts/Base.astro` e o `X-Robots-Tag` em `public/_headers`.

O endereço final fica em `site`, no `astro.config.mjs`: ele alimenta a imagem de compartilhamento (`public/capa.jpg`). Se o endereço mudar, troque ali e gere o build de novo.

Publicação na Netlify: suba o conteúdo de `dist/`, ou conecte o repositório (o `netlify.toml` já traz os comandos).

Os vídeos dos cases só tocam no domínio adapta.org, por isso cada case leva à sua página oficial.

Marca, fotos, textos e depoimentos pertencem à Adapta. A Special Gothic Adapta usa a licença OFL (`public/fonts/OFL.txt`).
