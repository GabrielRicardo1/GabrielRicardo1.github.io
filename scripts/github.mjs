// Busca na API pública do GitHub os dados dos repositórios listados em src/data/repos.json
// e grava src/data/github.json. Se a API falhar, o arquivo anterior fica como está
// e o build segue com ele.
//
// Uso: node scripts/github.mjs   (GITHUB_TOKEN opcional, só para não esbarrar no limite de requisições)

import { readFile, writeFile } from 'node:fs/promises';

const USUARIO = 'GabrielRicardo1';
const RAIZ = new URL('../', import.meta.url);
const SAIDA = new URL('src/data/github.json', RAIZ);

const cabecalhos = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  'X-GitHub-Api-Version': '2022-11-28',
};
if (process.env.GITHUB_TOKEN) cabecalhos.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function api(caminho) {
  const r = await fetch(`https://api.github.com/${caminho}`, { headers: cabecalhos });
  if (!r.ok) throw new Error(`${r.status} em ${caminho}`);
  return r;
}

// total de commits do branch padrão: pede 1 por página e lê o número da última página
async function contarCommits(repo) {
  const r = await api(`repos/${USUARIO}/${repo}/commits?per_page=1`);
  const link = r.headers.get('link') ?? '';
  const ultima = link.match(/[?&]page=(\d+)>; rel="last"/);
  if (ultima) return Number(ultima[1]);
  return (await r.json()).length;
}

async function main() {
  const nomes = JSON.parse(await readFile(new URL('src/data/repos.json', RAIZ), 'utf8'));
  const usuario = await (await api(`users/${USUARIO}`)).json();

  const repos = {};
  for (const nome of nomes) {
    const r = await (await api(`repos/${USUARIO}/${nome}`)).json();
    // nunca publica nada de repositório privado, mesmo que entre na lista por engano
    if (r.private) {
      console.warn(`ignorado (privado): ${nome}`);
      continue;
    }
    const linguagens = await (await api(`repos/${USUARIO}/${nome}/languages`)).json();
    repos[nome] = {
      url: r.html_url,
      descricao: r.description ?? '',
      homepage: r.homepage || null,
      criado: r.created_at,
      atualizado: r.pushed_at,
      estrelas: r.stargazers_count,
      topicos: r.topics ?? [],
      licenca: r.license?.spdx_id ?? null,
      linguagens,
      commits: await contarCommits(nome),
    };
    console.log(`${nome}: ${repos[nome].commits} commits`);
  }

  const dados = {
    gerado_em: new Date().toISOString(),
    usuario: {
      login: usuario.login,
      url: usuario.html_url,
      repos_publicos: usuario.public_repos,
      desde: usuario.created_at,
    },
    repos,
  };
  await writeFile(SAIDA, JSON.stringify(dados, null, 1) + '\n');
  console.log(`github.json atualizado (${Object.keys(repos).length} repositórios)`);
}

main().catch((erro) => {
  console.warn(`API do GitHub indisponível, mantendo o github.json anterior: ${erro.message}`);
});
