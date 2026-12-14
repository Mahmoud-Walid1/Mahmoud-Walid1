/**
 * Fetches public GitHub telemetry via GraphQL with REST fallback.
 * Strictly queries PUBLIC repositories so private work never leaks.
 */

const GRAPHQL_QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      totalCommitContributions
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
          }
        }
      }
    }
    repositories(
      first: 50
      ownerAffiliations: OWNER
      privacy: PUBLIC
      isFork: false
      orderBy: { field: PUSHED_AT, direction: DESC }
    ) {
      totalCount
      nodes {
        name
        description
        url
        homepageUrl
        pushedAt
        stargazerCount
        primaryLanguage { name color }
        languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node { name color }
          }
        }
      }
    }
  }
}`;

async function fetchViaGraphQL(username, token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'Mahmoud-Walid1-Profile-Engine',
    },
    body: JSON.stringify({ query: GRAPHQL_QUERY, variables: { login: username } }),
  });

  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);
  const json = await res.json();
  if (json.errors?.length) throw new Error(json.errors[0].message);
  if (!json.data?.user) throw new Error('GitHub user not found in GraphQL response');

  const { contributionsCollection, repositories } = json.data.user;
  return {
    totalContributions: contributionsCollection.contributionCalendar.totalContributions,
    weeks: contributionsCollection.contributionCalendar.weeks,
    publicRepoCount: repositories.totalCount,
    repos: repositories.nodes,
  };
}

async function fetchViaRest(username) {
  const headers = { 'User-Agent': 'Mahmoud-Walid1-Profile-Engine' };
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=50&sort=pushed`, { headers }),
  ]);

  if (!userRes.ok || !reposRes.ok) throw new Error('GitHub REST fallback failed');
  const user = await userRes.json();
  const rawRepos = await reposRes.json();

  const repos = rawRepos
    .filter((r) => !r.fork && !r.private)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepageUrl: r.homepage || null,
      pushedAt: r.pushed_at,
      stargazerCount: r.stargazers_count || 0,
      primaryLanguage: r.language ? { name: r.language, color: '#06B6D4' } : null,
      languages: { edges: [] },
    }));

  return {
    totalContributions: 0,
    weeks: [],
    publicRepoCount: user.public_repos ?? repos.length,
    repos,
  };
}

export async function fetchGitHubData(username) {
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    try {
      return await fetchViaGraphQL(username, token);
    } catch (err) {
      console.warn(`GraphQL failed (${err.message}), falling back to REST...`);
    }
  }
  return fetchViaRest(username);
}
