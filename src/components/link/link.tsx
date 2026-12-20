import { AnchorHTMLAttributes, MouseEvent } from "react";
import { navigate } from "../../lib/router";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

// Same-site paths like "/abc123" (not "//host" or "#anchor").
const isInternal = (href?: string) =>
  !!href && href.startsWith("/") && !href.startsWith("//");

/** An <a> that navigates client-side for internal links. */
export default function Link({ href, onClick, ...props }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      !event.defaultPrevented &&
      isInternal(href) &&
      event.button === 0 &&
      !props.target &&
      !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    ) {
      event.preventDefault();
      navigate(href!);
    }
  };

  return <a href={href || "#"} {...props} onClick={handleClick} />;
}
