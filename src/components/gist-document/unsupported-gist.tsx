import Notice from "../notice";

export default function UnsupportedGist() {
  return (
    <Notice title="Unsupported gist">
      Gists without a markdown file (.md or .markdown) aren&apos;t supported.
    </Notice>
  );
}
