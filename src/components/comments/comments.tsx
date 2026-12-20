import { GithubComment } from "../../types/github";
import Comment from "./comment";

interface GistCommentsProps {
  gistUrl: string;
  commentData?: GithubComment[];
}

export default function GistComments({
  gistUrl,
  commentData,
}: GistCommentsProps) {
  return (
    <section className="comments">
      {commentData?.length ? (
        <>
          <h2>Comments ({commentData.length})</h2>
          {commentData.map((comment) => (
            <Comment
              key={comment.id}
              body={comment.body}
              createdAt={comment.created_at}
              username={comment.user.login}
              avatarURL={comment.user.avatar_url}
              authorURL={comment.user.html_url}
              // This is an undocumented way to link directly to a gist comment
              commentURL={`${gistUrl}#gistcomment-${comment.id}`}
            />
          ))}
        </>
      ) : null}
      <a
        href={gistUrl}
        target="_blank"
        rel="noreferrer"
        className="comments-cta"
      >
        Comment on GitHub
      </a>
    </section>
  );
}
