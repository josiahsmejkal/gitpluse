export class PublicGitHubError extends Error {
  constructor(message: string, public readonly status: number, public readonly resetAt?: number) {
    super(message);
    this.name = "PublicGitHubError";
  }
}

export function isGitHubUsername(value: string) {
  return /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(value);
}

/** Read public GitHub data. Next.js shares the response cache for 15 minutes. */
export async function fetchPublicGitHub<T>(path: string): Promise<T> {
  const response = await fetch("https://api.github.com" + path, {
    headers: { Accept: "application/vnd.github+json" },
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(12_000)
  });
  if (!response.ok) {
    const reset = Number(response.headers.get("x-ratelimit-reset"));
    const limited = response.status === 429 ||
      (response.status === 403 && response.headers.get("x-ratelimit-remaining") === "0");
    throw new PublicGitHubError(
      limited ? "GitHub's public API rate limit was reached. Try again later." :
        response.status === 404 ? "GitHub user not found." : "GitHub data is temporarily unavailable.",
      response.status, limited && reset ? reset * 1000 : undefined
    );
  }
  return response.json() as Promise<T>;
}
