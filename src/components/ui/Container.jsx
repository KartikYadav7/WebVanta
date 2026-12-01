import { cn } from "@/lib/cn";

export default function Container({ as: Tag = "div", className, ...props }) {
  return <Tag className={cn("mx-auto w-full max-w-[1200px] px-6", className)} {...props} />;
}
