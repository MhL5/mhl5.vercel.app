import { Badge } from "@/components/ui/badge";
import {
  CardClassName,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@/components/ui/link";
import Img from "@/registry/new-york/Img/Img";
import { cn } from "cn";
import type { StaticImageData } from "next/image";

export type ProjectCardProps = {
  title: string;
  href?: `https://${string}`;
  description: string;
  status?: "coming soon";
  className?: string;
} & (
  | {
      video: string;
    }
  | {
      imageSrc: StaticImageData;
    }
);

export default function ProjectCard({
  title,
  href,
  description,
  className,
  status,
  ...props
}: ProjectCardProps) {
  return (
    <Link
      href={href || "#"}
      variant="outline"
      className={cn(
        CardClassName,
        "flex h-full cursor-pointer flex-col gap-0 overflow-hidden px-0 pt-0 pb-3 whitespace-normal",
        className,
      )}
      target="_blank"
    >
      {"video" in props ? (
        <video
          src={props.video}
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none mx-auto h-50 w-full object-cover object-top" // needed because random black line at bottom of video
        />
      ) : (
        <Img
          src={props.imageSrc}
          alt={title}
          width={1000}
          height={500}
          className="h-50 w-full overflow-hidden object-cover object-top"
        />
      )}

      <CardHeader className="mt-2.25 w-full px-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">{title}</CardTitle>
          {status === "coming soon" && (
            <Badge variant="info" className="capitalize">
              {status}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="mb-auto flex w-full flex-col px-3">
        <CardDescription className="w-full text-pretty text-muted-foreground">
          {description}
        </CardDescription>
      </CardContent>
    </Link>
  );
}
