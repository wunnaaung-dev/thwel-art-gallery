import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { InstagramIcon, MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Thwel, who draws slowly and by hand in ink, pencil and paint, and the little gallery made to give her drawings a home.",
};

const links = [
  { href: "https://instagram.com/your-handle", label: "Instagram", detail: "@your-handle", Icon: InstagramIcon },
  { href: "mailto:hello@example.com", label: "Email", detail: "hello@example.com", Icon: MailIcon },
];

export default function AboutPage() {
  return (
    <article className="mx-auto flex max-w-xl flex-col items-center pt-10 text-center">
      <Avatar size={144} alt="Portrait of Thwel" priority />
      <h1 className="mt-6 text-4xl font-semibold">Thwel</h1>
      <p className="mt-2 text-muted">Drawn by hand, kept with love</p>

      <div className="mt-8 space-y-4 text-left text-base leading-7">
        <p>
          Thwel draws the way she does everything: slowly, gently, and with her whole heart. A
          single ink line becomes a hundred, a quiet face appears out of pencil, a flower opens one
          petal at a time.
        </p>
        <p>
          I made this little gallery so her drawings would have a home of their own, a place where
          every line she&apos;s ever been patient with gets to be seen. Nothing here is retouched.
          These are just her hands, her paper, and the hours she gave to them.
        </p>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-3">
        {links.map(({ href, label, detail, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-chip px-5 font-semibold hover:bg-hover"
            >
              <Icon />
              <span>{label}</span>
              <span className="font-normal text-muted">{detail}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-center text-sm text-[#767676]">
        Made with love for Thwel{" "}
        <span aria-hidden="true" className="text-[#E60023]">
          ♡
        </span>
      </p>

      <Link href="/" className="mt-4 text-sm font-semibold underline underline-offset-4">
        Back to the gallery
      </Link>
    </article>
  );
}
