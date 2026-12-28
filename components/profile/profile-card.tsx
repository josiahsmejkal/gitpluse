import type { GitHubProfile } from "@/lib/github";
import { formatDate, formatNumber } from "@/lib/utils";

export function ProfileCard({ profile }: { profile: GitHubProfile }) {
  return (
    <article className="profile-card" id="overview">
      <Image
        className="profile-avatar"
        src={profile.avatar_url}
        alt={`${profile.name ?? profile.login} avatar`}
        width={112}
        height={112}
      />
      <div className="profile-summary">
        <p className="section-kicker">GitHub profile</p>
        <h2>{profile.name ?? profile.login}</h2>
        <a href={profile.html_url} target="_blank" rel="noopener noreferrer">@{profile.login}</a>
        {profile.bio ? <p className="profile-bio">{profile.bio}</p> : null}
        <dl className="profile-meta">
          {profile.company ? <div><dt>Company</dt><dd>{profile.company}</dd></div> : null}
          {profile.location ? <div><dt>Location</dt><dd>{profile.location}</dd></div> : null}
          {profile.blog ? <div><dt>Website</dt><dd><a href={profile.blog.startsWith("http") ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer">{profile.blog}</a></dd></div> : null}
          {profile.twitter_username ? <div><dt>Twitter / X</dt><dd><a href={`https://x.com/${profile.twitter_username}`} target="_blank" rel="noopener noreferrer">@{profile.twitter_username}</a></dd></div> : null}
          <div><dt>Created</dt><dd>{formatDate(profile.created_at)}</dd></div>
        </dl>
      </div>
      <dl className="profile-counts">
        <div><dt>{formatNumber(profile.public_repos)}</dt><dd>Repositories</dd></div>
        <div><dt>{formatNumber(profile.public_gists)}</dt><dd>Gists</dd></div>
        <div><dt>{formatNumber(profile.followers)}</dt><dd>Followers</dd></div>
        <div><dt>{formatNumber(profile.following)}</dt><dd>Following</dd></div>
      </dl>
    </article>
  );
}
import Image from "next/image";
