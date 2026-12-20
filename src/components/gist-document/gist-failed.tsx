import Notice from "../notice";

export default function GistFailed() {
  return (
    <Notice title="Failed to load gist">
      The gist may not exist, or GitHub&apos;s rate limit may have been
      reached. Try again in a little while.
    </Notice>
  );
}
