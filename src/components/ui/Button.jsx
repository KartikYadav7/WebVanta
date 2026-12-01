import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = { primary: "btn-primary", brand: "btn-brand", secondary: "btn-secondary", light: "btn-light" };
const sizes = { sm: "btn-sm", md: "", lg: "btn-lg" };

/** Renders <Link>, external <a> or <button>. Styles live in globals.css (.btn-*). */
export default function Button({ variant = "primary", size = "md", href, external, className, children, ...props }) {
  const classes = cn("btn", variants[variant], sizes[size], className);
  if (href && (external || /^(https?:|mailto:|tel:)/.test(href))) {
    return <a href={href} className={classes} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} {...props}>{children}</a>;
  }
  if (href) return <Link href={href} className={classes} {...props}>{children}</Link>;
  return <button className={classes} {...props}>{children}</button>;
}
