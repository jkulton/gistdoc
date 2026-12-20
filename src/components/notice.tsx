import { PropsWithChildren } from "react";
import { Link } from "./link";

/** A centered message for empty and error states. */
export default function Notice({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <div className="notice">
      <h2>{title}</h2>
      <p>{children}</p>
      <Link href="/">Go home</Link>
    </div>
  );
}
