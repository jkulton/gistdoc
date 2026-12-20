import Markdown from "../markdown";
import GistMeta from "./gist-meta";
import { Gist, GithubComment } from "../../types/github";
import UnsupportedGist from "./unsupported-gist";
import { Comments } from "../comments";
import { findMarkdownFile } from "../../lib/utility";

interface GistDocumentProps {
  gistData?: Gist;
  commentData?: GithubComment[];
  showMeta?: boolean;
  showComments?: boolean;
}

export default function GistDocument({
  gistData,
  commentData,
  showMeta = true,
  showComments = true,
}: GistDocumentProps) {
  const files = gistData?.files || {};
  const markdownFile = findMarkdownFile(Object.keys(files));

  if (!markdownFile || !gistData) return <UnsupportedGist />;

  const { content } = files[markdownFile];

  return (
    <>
      <Markdown document={content} />
      {showMeta ? (
        <GistMeta
          author={gistData.owner}
          updatedAt={gistData.updated_at}
          gistUrl={gistData.html_url}
        />
      ) : null}
      {showComments ? (
        <Comments commentData={commentData} gistUrl={gistData.html_url} />
      ) : null}
    </>
  );
}
