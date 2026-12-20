import { formatDate, formatDateTime } from "../../lib/dates";
import { GithubUser } from "../../types/github";
import Avatar from "../avatar";

interface GistMetaProps {
  author: GithubUser;
  updatedAt: string;
  gistUrl: string;
}

/** Author and date, signed off at the end of the post. */
export default function GistMeta({ author, updatedAt, gistUrl }: GistMetaProps) {
  return (
    <footer className="byline">
      <a href={author.html_url}>
        <Avatar src={author.avatar_url} login={author.login} size={28} />
        {author.login}
      </a>
      <a href={gistUrl} title={formatDateTime(updatedAt)}>
        {formatDate(updatedAt)}
      </a>
    </footer>
  );
}
