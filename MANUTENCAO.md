# Manutenção

Como mexer no site sem quebrar nada. Tudo que é texto e dado fica em `src/content/`, `src/data/` e `src/i18n/`; os componentes quase nunca precisam mudar.

## Adicionar um projeto

1. Crie `src/content/projetos/<id>.yaml`. O `<id>` vira o endereço: `/projetos/<id>/`.
2. Copie um projeto parecido como ponto de partida: `lastro.yaml` para um projeto principal completo, `tutoriais-web.yaml` para um menor, `cifras.yaml` para o arquivo.
3. Escolha o `nivel`:
   - `estrategico`: aparece em destaque no início e no hub, com página própria e imagem de compartilhamento.
   - `secundario`: card no hub e página própria.
   - `arquivo`: só uma linha no hub, com link direto para o GitHub.
4. `categorias` usa as chaves de `src/data/categorias.ts`. Para criar uma área nova, adicione lá.
5. Em `repos`, ponha o nome exato do repositório e acrescente o mesmo nome em `src/data/repos.json`, depois rode `npm run github`.
6. `npm run check` aponta campo faltando ou valor errado antes do build.

Regras do conteúdo:

- Só entra o que está no repositório, no currículo ou foi confirmado. Número sem fonte não entra.
- Dado simulado leva `simulado: true` na imagem da galeria e uma linha em `avisos`.
- Cada seção tem `texto` (para qualquer leitor) e `tecnico` opcional (abre na leitura técnica). Os dois aceitam **negrito**, *itálico*, `código` e [links](https://exemplo.com).

### Mapa do início

O triângulo da página inicial posiciona cada projeto pelo campo `mapa: { t, d, m }` (tecnologia, dados, mercado). Os três somam 1. Projetos sem `mapa` ficam de fora.

## Imagens

As imagens dos projetos ficam em `public/img/projetos/<projeto>/<nome>-800.webp` e `-1600.webp`, com o tamanho registrado em `src/data/imagens.json`. Não precisa gerar à mão:

```bash
python scripts/imagens.py --lastro ../lastro --olist ../olist-storytelling --extras <pasta>
```

- `--lastro` e `--olist` apontam para os clones dos repositórios.
- `--extras` é uma pasta com imagens soltas no formato `<projeto>__<nome>.png` (ou `.jpg`, `.webp`).
- Os três argumentos são opcionais: só as imagens das fontes passadas são refeitas, as outras ficam como estão.
- No YAML a imagem é referenciada como `<projeto>/<nome>`, sem extensão.

Precisa de Python com Pillow.

## Gráficos

As séries dos gráficos são extraídas dos repositórios dos projetos e salvas em `src/data/series/`:

```bash
python scripts/dados_projetos.py --lastro ../lastro --olist ../olist-storytelling
```

Precisa de Python com pandas. O script lê os mesmos arquivos que os notebooks e o laboratório do Lastro usam, então os números batem com o que está nos projetos. Depois de rodar, confira no `git diff` se algo mudou de verdade.

Para colocar um gráfico numa página, use o id em `visual.graficos` ou `resultados.graficos` do YAML. Os ids disponíveis estão em `src/components/graficos/Grafico.astro`.

## Dados do GitHub

```bash
npm run github
```

Atualiza `src/data/github.json` com linguagens, commits, último commit, datas e licença dos repositórios de `repos.json`, e a lista `atividade` com os últimos commits de todos os repositórios públicos (menos forks, arquivados e o README do perfil). Repositórios privados são ignorados mesmo que estejam na lista. Se a API falhar, o arquivo anterior continua valendo e o build não quebra. No deploy isso roda sozinho, todo dia às 6h de Brasília. Localmente, sem token, a API corta em 60 requisições por hora; com o token da conta pessoal:

```bash
GITHUB_TOKEN=$(GH_CONFIG_DIR=~/.config/gh-pessoal gh auth token) npm run github
```

### No navegador

O HTML já sai com os dados do build. Depois que a página carrega, `src/scripts/github-vivo.ts` busca a versão atual na API pública do GitHub e troca só os trechos marcados:

- `data-gh-publicos`: número de repositórios públicos.
- `<time data-gh-push="<repo>">`: data do último push; com `data-relativo`, vira "há 2 horas".
- `data-gh-descricao="<repo>"`: descrição do repositório.
- `data-gh-sync`: o aviso de sincronização (ponto verde quando veio da API agora, cinza quando é o dado do build, latão quando a API falhou e ficou o que estava guardado).
- `components/Atividade.astro`: a lista de últimos commits da página inicial.

São 2 requisições por visita (usuário e lista de repositórios) mais 1 por repositório que recebeu push depois da última leitura. O resultado fica 15 minutos no `localStorage`. Se a API responder com limite de requisições, o navegador para de chamar até o horário de reset que ela informa. Com economia de dados ligada ou sem rede, nada é buscado.

## Imagens de compartilhamento e ícones

```bash
npm run imagens-site
```

Gera `public/og.png`, uma imagem por projeto principal em `public/og/` e os ícones em PNG. Usa o Edge ou o Chrome instalado. Rode de novo quando mudar o título, o subtítulo ou a capa de um projeto principal.

## Currículo em PDF

```bash
npm run build
npm run curriculo
```

A página `/curriculo/` é montada com os mesmos dados de `src/data/perfil.ts` e dos projetos principais. O comando imprime essa página em A4 e grava `public/curriculo-gabriel-couto-ricardo.pdf`, que vai junto no próximo deploy. O PDF não é gerado no deploy: rode de novo e faça commit sempre que mudar experiência, formação, certificações ou os projetos principais. Se passar de uma página, o comando avisa.

## Perfil, experiência e competências

- `src/data/perfil.ts`: contato, experiências (com os cargos dentro da mesma empresa em `etapas`), formação, certificações e cursos. É a fonte do site e do currículo.
- `src/data/competencias.ts`: as áreas da página de trajetória, cada uma com as ferramentas, onde foram usadas e os links para conferir.
- O texto corrido da trajetória fica no dicionário, em `sobre.texto` de `src/i18n/pt-BR.ts` (e a versão em inglês em `src/i18n/en.ts`).
- Cada item tem um campo `en` com os textos em inglês. Nomes próprios (empresa, escola, título de curso) ficam só no original.

## Português e inglês

O site abre em português e tem um seletor `PT-BR | EN` no cabeçalho. A troca é na hora, sem recarregar: o HTML já sai com as duas línguas e o CSS mostra a do `<html lang>`. A escolha fica no `localStorage` (chave `lang`) e vale para as outras páginas.

- Textos da interface: `src/i18n/pt-BR.ts` e `src/i18n/en.ts`, com as mesmas chaves. O `en.ts` é tipado pelo português, então `npm run check` acusa chave faltando, e o build também para.
- Projetos: o bloco `en:` no fim de cada YAML repete os campos de texto na mesma ordem, em inglês. O resto (imagens, links, números de ano, repositórios) vem do português. Campo novo no português sem o par em inglês quebra o build.
- Perfil e competências: o campo `en` de cada item em `src/data/perfil.ts` e `src/data/competencias.ts`.
- Nos componentes, texto visível passa por `<T t={...} />`, e atributos (`alt`, `title`, `aria-label`) por `atributos({...})`. No navegador, `txt('chave')` de `src/scripts/idioma.ts` lê os textos do script.
- O currículo traduz a tela, mas a impressão e o PDF saem sempre em português.

```bash
npm run i18n
```

Confere as chaves dos dois dicionários, os blocos `en` dos projetos, travessão e palavras proibidas no inglês, e texto em português escrito direto num componente. Também avisa quando os números de um texto não batem entre as duas línguas, para revisar à mão. O deploy roda essa conferência antes do build.

## Publicar

Todo push na `main` publica sozinho pelo GitHub Actions (`.github/workflows/deploy.yml`): instala, busca os dados do GitHub, gera o site, confere os links e publica. Se um link interno estiver quebrado, o deploy para antes de publicar.

Para conferir links externos também (demora mais):

```bash
npm run build && npm run links -- --externos
```

## Visual

Cores, tipografia e espaçamentos estão nas variáveis do topo de `src/styles/global.css`.

Movimento: a troca de página usa a transição nativa do navegador (`@view-transition` no CSS, sem JS). Título e capa de um projeto têm `view-transition-name` igual no card e na página, então o navegador leva um até o outro. Os números grandes contam até o valor quando aparecem, e a barra de leitura das páginas de projeto acompanha a rolagem. A transição e a contagem desligam com `prefers-reduced-motion`. Paleta: papel (`--papel`), tinta (`--tinta`), latão como cor de destaque (`--latao`), e petróleo e ferrugem só nos gráficos, para comparar o que melhora e o que piora.
