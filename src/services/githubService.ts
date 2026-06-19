export interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
  avatarUrl: string;
  name: string;
}

export async function fetchGitHubStats(): Promise<GitHubStats> {
  const response = await fetch(
    "https://api.github.com/users/0kartik"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch GitHub profile");
  }

  const data = await response.json();

  return {
    publicRepos: data.public_repos,
    followers: data.followers,
    following: data.following,
    avatarUrl: data.avatar_url,
    name: data.name,
  };
}