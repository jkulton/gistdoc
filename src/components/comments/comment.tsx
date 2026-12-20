import { formatDateTime, timeAgo } from "../../lib/dates";
import Avatar from "../avatar";
import Markdown from "../markdown/Markdown";

interface CommentProps {
  body: string;
  createdAt: string;
  username: string;
  avatarURL: string;
  authorURL: string;
  commentURL: string;
}

export default function Comment({
  body,
  createdAt,
  username,
  avatarURL,
  authorURL,
  commentURL,
}: CommentProps) {
  return (
    <article className="comment">
      <div className="comment-header">
        <a href={authorURL} className="comment-author">
          <Avatar src={avatarURL} login={username} size={28} />
          {username}
        </a>
        <a href={commentURL} title={formatDateTime(createdAt)}>
          {timeAgo(createdAt)}
        </a>
      </div>
      <Markdown document={body} />
    </article>
  );
}
