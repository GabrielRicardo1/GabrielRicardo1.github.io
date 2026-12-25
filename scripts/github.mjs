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

// pede 1 commit por página: o corpo traz o último commit e o cabeçalho link,
// o número da última página, que é o total de commits do branch padrão
async function commits(repo) {
  const r = await api(`repos/${USUARIO}/${repo}/commits?per_page=1`);
  const lista = await r.json();
  const ultima = (r.headers.get('link') ?? '').match(/[?&]page=(\d+)>; rel="last"/);
  return { total: ultima ? Number(ultima[1]) : lista.length, ultimo: resumoCommit(lista[0]) };
}

function resumoCommit(c) {
  if (!c) return null;
  return {
    mensagem: c.commit.message.split('\n')[0].slice(0, 140),
    data: c.commit.committer?.date ?? c.commit.author?.date,
    sha: c.sha.slice(0, 7),
    url: c.html_url,
  };
}

const ATIVIDADE = 6;

// no feed de atividade, commits de manutenção (tradução, CI, dependências) dão lugar ao último commit de conteúdo
const MANUTENCAO = /^(translate|ci\b|ci:|bump|merge|chore|build\(deps)|dependabot|actions versions|permissions/i;
async function commitDeConteudo(repo) {
  const lista = await (await api(`repos/${USUARIO}/${repo}/commits?per_page=15`)).json();
  return resumoCommit(lista.find((c) => !MANUTENCAO.test(c.commit.message)) ?? lista[0]);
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
    const c = await commits(nome);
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
      commits: c.total,
      ultimo_commit: c.ultimo,
    };
    console.log(`${nome}: ${repos[nome].commits} commits`);
  }

  // atividade recente: todos os repositórios públicos, não só os do site,
  // menos forks, arquivados e o README do perfil
  const publicos = await (await api(`users/${USUARIO}/repos?per_page=100&sort=pushed`)).json();
  const atividade = [];
  for (const r of publicos) {
    if (atividade.length >= ATIVIDADE) break;
    if (r.private || r.fork || r.archived || r.name === USUARIO) continue;
    const ultimo = await commitDeConteudo(r.name);
    if (ultimo) atividade.push({ repo: r.name, push: r.pushed_at, ...ultimo });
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
    atividade,
  };
  await writeFile(SAIDA, JSON.stringify(dados, null, 1) + '\n');
  console.log(`github.json atualizado (${Object.keys(repos).length} repositórios)`);
}

main().catch((erro) => {
  console.warn(`API do GitHub indisponível, mantendo o github.json anterior: ${erro.message}`);
});
