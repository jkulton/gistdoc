import Notice from "../components/notice";
import Footer from "../components/footer";
import Header from "../components/header";
import { useDocumentHead } from "../lib/use-document-head";

export default function NotFound() {
  useDocumentHead("Page not found | Gistdoc");

  return (
    <div className="page">
      <Header variant="minimal" />
      <main className="article">
        <Notice title="Page not found">
          Gistdoc pages look like gistdoc.com/&lt;gist id&gt;.
        </Notice>
      </main>
      <Footer />
    </div>
  );
}
