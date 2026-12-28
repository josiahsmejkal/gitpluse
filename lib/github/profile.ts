import { fetchPublicGitHub, isGitHubUsername, PublicGitHubError } from "./github";

export type PublicProfile = {
  login: string; name: string | null; avatar_url: string; html_url: string;
  bio: string | null; company: string | null; blog: string | null; location: string | null;
  twitter_username: string | null; email: string | null; created_at: string;
  public_repos: number; public_gists: number; followers: number; following: number;
};
export type PublicOrganization = { login: string; avatar_url: string; description: string | null };

function userPath(username: string) {
  if (!isGitHubUsername(username)) throw new PublicGitHubError("Invalid GitHub username.", 400);
  return "/users/" + encodeURIComponent(username);
}
export function fetchPublicProfile(username: string) {
  return fetchPublicGitHub<PublicProfile>(userPath(username));
}
export function fetchPublicOrganizations(username: string) {
  return fetchPublicGitHub<PublicOrganization[]>(userPath(username) + "/orgs?per_page=100");
}
