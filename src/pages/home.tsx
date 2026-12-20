import {
  GistDocument,
  GistDocumentSkeleton,
} from "../components/gist-document";
import GistFailed from "../components/gist-document/gist-failed";
import Footer from "../components/footer";
import Header from "../components/header";
import Logo from "../components/logo";
import constants from "../constants";
import { useFetch } from "../lib/use-fetch";
import { useDocumentHead } from "../lib/use-document-head";
import { Gist } from "../types/github";

const DESCRIPTION =
  "Quickly view GitHub markdown gists as simple blog-style pages";

export default function Home() {
  const gistUrl = `${constants.GITHUB_API_BASE_URL}/gists/${constants.GIST.HOME}`;
  const { data: gistData, error: gistError } = useFetch<Gist>(gistUrl);

  useDocumentHead("Gistdoc", DESCRIPTION);

  return (
    <div className="page">
      <Header />
      <div className="home-banner" aria-hidden="true">
        <Logo />
      </div>
      <main className="article">
        {gistError ? (
          <GistFailed />
        ) : gistData ? (
          <GistDocument
            gistData={gistData}
            showMeta={false}
            showComments={false}
          />
        ) : (
          <GistDocumentSkeleton />
        )}
      </main>
      <Footer />
    </div>
  );
}
