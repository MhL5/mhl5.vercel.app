import ProjectCard, {
  type ProjectCardProps,
} from "@/app/(with-navigation)/_components/my-projects/ProjectCard";
import anywriteImg from "@/app/(with-navigation)/_components/my-projects/assets/anywrite.png";
import appleAppsImg from "@/app/(with-navigation)/_components/my-projects/assets/apple-apps.png";
import kafshMeImg from "@/app/(with-navigation)/_components/my-projects/assets/kafsh-me.png";
import pingRoomImg from "@/app/(with-navigation)/_components/my-projects/assets/pingroom.png";
import stopifyImg from "@/app/(with-navigation)/_components/my-projects/assets/stopify.png";
import vsimImg from "@/app/(with-navigation)/_components/my-projects/assets/vsim.png";
import AutoGrid from "@/registry/new-york/AutoGrid/AutoGrid";
import { cn } from "cn";
import type { ComponentProps } from "react";

const projects: ProjectCardProps[] = [
  {
    title: "Anywrite",
    description:
      "One AI on your iPhone, Android, Mac and PC, with one memory of how you write. Say it in whatever language it comes to you, even two at once, and AnyWrite writes the message you meant, in any app.",
    href: "https://anywrite.ai",
    imageSrc: anywriteImg,
  },
  {
    title: "Vsim",
    description:
      "Online SMS verification service with virtual phone numbers from various countries around the world.",
    href: "https://vsimapp.com",
    imageSrc: vsimImg,
  },
  {
    title: "AppleApps",
    description:
      "Find apps for the life between notifications. Explore the catalog, read documented app audits and compare your shortlist before downloading.",
    href: "https://www.appleapps.io",
    imageSrc: appleAppsImg,
  },
  {
    title: "KafshMe",
    description:
      "Experience handcrafted orthopedic shoes featuring ergonomic designs, genuine leather, and pressure-relieving heel cushions. Take a confident step toward healthier feet and a pain-free lifestyle.",
    href: "https://kafsh.me",
    status: "coming soon",
    imageSrc: kafshMeImg,
  },
  {
    title: "Pingroom",
    description:
      "One Tap, Everyone Knows. Quick updates, questions, and answers between people, apps, and AI. Short-form communication on iPhone, Android, and the web.",
    href: "https://pingroom.io",
    imageSrc: pingRoomImg,
  },
  {
    title: "Stopify",
    description:
      "Play Stopify is a party game for iPhone and Android. Play with a visible or hidden timer and try to hit the buzzer at exactly the target time.",
    href: "https://playstopify.com",
    imageSrc: stopifyImg,
  },
  // {
  //   title: "SyncLine",
  //   description:
  //     "The first CRM that imports your WhatsApp & Telegram history and makes every chat instantly searchable",
  //   href: "https://app.syncline.ai",
  //   dates: "September 01, 2025",
  //   status: "in progress",
  //   technologies: [
  //     "NextJs 15",
  //     "Typescript",
  //     "TailwindCSS",
  //     "Shadcn UI",
  //     "Tanstack query",
  //     "next-mdx-remote",
  //   ],
  //   imageSrc: synclineImg,
  // },
];

export default function MyProjects({
  className,
  ...props
}: ComponentProps<"section">) {
  return (
    <section
      className={cn("mx-auto w-full max-w-7xl px-5", className)}
      {...props}
    >
      <header className="mx-auto mb-10 w-full max-w-lg space-y-6 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">
          Check out my latest work
        </h2>
        <p className="text-base text-muted-foreground">
          I&apos;ve worked on a variety of projects, from simple websites to
          complex web applications. Here are a few of my favorites
        </p>
      </header>

      <AutoGrid
        gap="1rem"
        maxColCount={3}
        minColSize="15rem"
        as="ul"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((p) => (
          <li key={p.title}>
            <ProjectCard {...p} />
          </li>
        ))}
      </AutoGrid>
    </section>
  );
}
