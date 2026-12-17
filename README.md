# gabrielricardo1.github.io

Meu site pessoal: quem eu sou, o que já fiz e os projetos contados do problema ao resultado.

No ar em https://gabrielricardo1.github.io/

## O que tem aqui

- **Início**: apresentação, os dois projetos principais e um resumo da trajetória.
- **Projetos**: o hub com todos os trabalhos, com filtro por área e por "está no ar". Os principais têm página própria, contada em nove partes (contexto, problema, objetivo, solução, visual, engenharia, resultados, aprendizados e acesso). Cada página tem duas leituras: a executiva, para quem decide, e a técnica, que abre os detalhes de código e arquitetura.
- **Trajetória**: formação, experiência profissional, certificações e competências, cada uma apontando para onde dá para conferir.
- **Currículo**: uma página pronta para impressão, com o mesmo conteúdo em PDF para baixar.

## Como é feito

- [Astro](https://astro.build) gerando páginas estáticas, sem framework de interface. O pouco de JavaScript que existe (filtros, gráficos, galeria) roda direto no navegador.
- CSS próprio, sem biblioteca de componentes. Fontes Newsreader, Geist e Geist Mono servidas pelo próprio site.
- Os gráficos são SVG montados no build a partir de séries extraídas dos repositórios dos projetos (`src/data/series/`).
- Os dados dos repositórios (linguagens, commits, datas) vêm da API do GitHub no build. A lista de quais repositórios aparecem é escolhida à mão em `src/data/repos.json`.
- Publicado pelo GitHub Actions no GitHub Pages a cada push na `main` e todo dia, para atualizar os números do GitHub. No navegador, a página ainda busca a versão atual na API e guarda por 15 minutos.

## Rodar localmente

Precisa do Node 22.23 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:4321
```

Antes de subir uma mudança:

```bash
npm run check      # tipos e conteúdo dos projetos
npm run build
npm run links      # links internos quebrados
```

Para adicionar um projeto, trocar imagens ou atualizar os gráficos, veja o [MANUTENCAO.md](MANUTENCAO.md).

## Estrutura

```
src/
  content/projetos/   um arquivo YAML por projeto
  data/               perfil, experiências, competências, séries dos gráficos
  components/         peças da interface e os gráficos
  pages/              início, hub, página de projeto, trajetória e 404
  styles/global.css   cores, tipografia e componentes base
scripts/              extração de dados, imagens e checagem de links
public/               imagens, ícones e imagens de compartilhamento
```

## Avisos

Os dados de mercado usados nos projetos vêm de fontes públicas. Telas marcadas como simuladas usam dados inventados para demonstração. Nada aqui é recomendação de investimento.
