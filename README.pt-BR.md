[English](README.md) | **Português**

# gabrielricardo1.github.io

Meu site pessoal: quem eu sou, onde trabalhei e os projetos, cada um contado do problema ao resultado.

No ar em https://gabrielricardo1.github.io/

## Páginas

- **Início** (`/`): apresentação, os três projetos principais, um mapa dos projetos por tecnologia, dados e mercado, e os últimos commits.
- **Projetos** (`/projetos/`): todos os trabalhos, com filtro por área e por "está no ar". Os projetos principais e os estudos têm página própria (`/projetos/<id>/`), com uma leitura executiva e uma técnica, que abre os detalhes de código e arquitetura.
- **Mercado** (`/mercado/`): o lado de mercado financeiro dos projetos (Lastro e Trava), com os achados e onde conferir cada um.
- **Trajetória** (`/sobre/`): experiência, formação, certificações e competências, cada uma apontando para onde dá para conferir.
- **Currículo** (`/curriculo/`): uma página pronta para impressão, com o mesmo conteúdo em PDF para baixar.

O site abre em português e tem um seletor `PT-BR | EN` no cabeçalho. A troca é na hora, sem recarregar: o HTML já sai com as duas línguas, e a escolha fica no `localStorage` (chave `lang`), então vale para as outras páginas e para os sites dos projetos no mesmo domínio.

## Como é feito

- [Astro](https://astro.build) gerando páginas estáticas, sem framework de interface. O pouco de JavaScript que existe (seletor de idioma, filtros, gráficos, galeria, dados do GitHub ao vivo) roda direto no navegador.
- CSS próprio, sem biblioteca de componentes. Fontes Newsreader, Geist e Geist Mono servidas pelo próprio site.
- Os gráficos são SVG montados no build a partir de séries extraídas dos repositórios dos projetos (`src/data/series/`).
- Os dados dos repositórios (linguagens, commits, datas) vêm da API do GitHub no build; a lista de quais repositórios aparecem é escolhida à mão em `src/data/repos.json`. No navegador, a página ainda busca a versão atual na API e guarda por 15 minutos.
- Publicado pelo GitHub Actions no GitHub Pages a cada push na `main` e uma vez por dia, para atualizar os números do GitHub.

### Código em português

Nos meus outros repositórios a regra é código em inglês e texto dos notebooks em português. Este é a exceção, por decisão: o site é escrito primeiro para quem lê em português, então nomes de arquivo, identificadores, comentários e o manual ([MANUTENCAO.md](MANUTENCAO.md)) ficam em português. A versão em inglês de todo texto visível fica em `src/i18n/en.ts`, no bloco `en` de cada YAML de projeto e no campo `en` de cada item do perfil.

## Rodar localmente

Precisa do Node 24 ou mais novo, a mesma versão do deploy (`engines` no `package.json`).

```bash
npm ci
npm run dev        # http://localhost:4321
```

Antes de subir uma mudança, rode as mesmas conferências do deploy:

```bash
npm run check      # tipos e conteúdo dos projetos (astro check)
npm run i18n       # português e inglês em dia: chaves, blocos en, números
npm run build
npm run links      # links internos quebrados em dist/
```

O deploy para na primeira que falhar; uma mudança que pule alguma pode deixar o site na versão anterior.

Para adicionar um projeto, trocar imagens, atualizar os gráficos ou gerar de novo o PDF do currículo, veja o [MANUTENCAO.md](MANUTENCAO.md). Os scripts em Python de `scripts/` (`dados_projetos.py` e `imagens.py`) rodam à mão, fora do build; os pacotes estão em `scripts/requirements.txt`.

## Estrutura

```
src/
  content/projetos/   um arquivo YAML por projeto, com a versão em inglês no bloco en
  data/               perfil e experiências (perfil.ts), competências, categorias, repositórios
                      escolhidos, dados do GitHub, tamanhos das imagens e séries dos gráficos
  i18n/               textos da interface (pt-BR.ts, en.ts) e a conferência de paridade entre eles
  components/         peças da interface, gráficos (graficos/) e partes da página de projeto (projeto/)
  layouts/Base.astro  head, cabeçalho, rodapé e o script de idioma que roda antes da primeira pintura
  lib/                funções de dados, escalas dos gráficos, Markdown mínimo e JSON seguro no HTML
  pages/              início, hub de projetos, página de projeto, mercado, trajetória, currículo e 404
  scripts/            código do navegador: seletor de idioma (idioma.ts) e dados do GitHub ao vivo (github-vivo.ts)
  styles/global.css   cores, tipografia e componentes base
scripts/              dados do GitHub, conferência de links e de traduções, imagens de compartilhamento,
                      PDF do currículo, séries dos gráficos e imagens dos projetos
public/               imagens, ícones, imagens de compartilhamento e o PDF do currículo
```

## Avisos

Os dados de mercado usados nos projetos vêm de fontes públicas. Telas marcadas como simuladas usam dados inventados para demonstração. Nada aqui é recomendação de investimento.
