export default function GistDocumentSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <div className="skeleton-line title" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton-line" />
      ))}
      <div className="skeleton-line short" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton-line" />
      ))}
      <div className="skeleton-line short" />
    </div>
  );
}
