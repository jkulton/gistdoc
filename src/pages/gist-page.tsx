import {
  GistDocument,
  GistDocumentSkeleton,
} from "../components/gist-document";
import GistFailed from "../components/gist-document/gist-failed";
import Footer from "../components/footer";
import Header from "../components/header";
import constants from "../constants";
import { useFetch } from "../lib/use-fetch";
import { useDocumentHead } from "../lib/use-document-head";
import { Gist, GithubComment } from "../types/github";

export default function GistPage({ gistId }: { gistId: string }) {
  const gistUrl = `${constants.GITHUB_API_BASE_URL}/gists/${gistId}`;
  const gistCommentsUrl = `${gistUrl}/comments`;

  const { data: gistData, error: gistError } = useFetch<Gist>(gistUrl);
  const { data: commentData } = useFetch<GithubComment[]>(
    gistData && gistData.comments > 0 ? gistCommentsUrl : null
  );

  const description = gistData?.description || undefined;
  useDocumentHead(
    description ? `${description} | Gistdoc` : "Gistdoc",
    description
  );

  return (
    <div className="page">
      {/* React 19 hoists this into <head>. Secret gists shouldn't be indexed. */}
      {gistData?.public === false && <meta name="robots" content="noindex" />}
      <Header variant="minimal" />
      <main className="article">
        {gistError ? (
          <GistFailed />
        ) : gistData ? (
          <GistDocument gistData={gistData} commentData={commentData} />
        ) : (
          <GistDocumentSkeleton />
        )}
      </main>
      <Footer />
    </div>
  );
}
