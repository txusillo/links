import Image from "next/image";
import { links } from "@/data/links";
import { LinkCard } from "@/components/LinkCard";
import { P5BackgroundClient } from "@/components/P5BackgroundClient";

export default function Page() {
  return (
    <main className="relative min-h-screen flex flex-col px-6 py-12 sm:py-16">
      <P5BackgroundClient />

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm mx-auto flex-1 justify-center">
        {/* Identity header */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-widest uppercase" style={{ color: "var(--muted)" }}>
            <span style={{ color: "var(--green)" }}>~/</span>txusillo
          </p>

          <div
            className="w-24 h-24 rounded-full overflow-hidden shrink-0"
            style={{
              outline: "2px solid var(--green)",
              outlineOffset: "4px",
            }}
          >
            <Image
              src="/foto-profile.png"
              alt="txusillo"
              width={96}
              height={96}
              className="object-cover w-full h-full"
              priority
            />
          </div>

          <h1 className="text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
            txusillo
          </h1>

          <p className="text-xs uppercase tracking-widest" style={{ color: "var(--green)" }}>
            engineer · artist · creator
          </p>
        </div>

        {/* Link list */}
        <nav className="flex flex-col gap-3 w-full">
          {links.map((link) => (
            <LinkCard key={link.url} link={link} />
          ))}
        </nav>
      </div>

      {/* Footer — always at the bottom */}
      <footer className="relative z-10 text-center mt-8">
        <p className="text-xs" style={{ color: "var(--border)" }}>
          © {new Date().getFullYear()} txusillo_
        </p>
      </footer>
    </main>
  );
}
