import Image from "next/image";
import { links } from "@/data/links";
import { LinkCard } from "@/components/LinkCard";
import { P5BackgroundClient } from "@/components/P5BackgroundClient";

export default function Page() {
  return (
    <main className="relative min-h-screen flex flex-col px-6 py-12 sm:py-16">
      <P5BackgroundClient />

      {/* Overlay to improve content readability over the animated background */}
      <div className="fixed inset-0 z-[1]" style={{ background: "rgba(0,0,0,0.65)" }} />

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-sm mx-auto flex-1 justify-center">
        {/* Identity header */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-widest uppercase" style={{ color: "var(--muted)" }}>
            <span style={{ color: "var(--green)" }}>~/</span>txusillo/links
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

          <p
            className="text-xs uppercase tracking-widest px-3 py-1 rounded-sm"
            style={{ color: "#111111", background: "#ffffff" }}
          >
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
      <footer className="relative z-10 flex justify-center mt-8">
        <p
          className="text-xs font-bold px-3 py-1 rounded-sm"
          style={{ color: "#ffffff", background: "var(--green)" }}
        >
          © {new Date().getFullYear()} txusillo
        </p>
      </footer>
    </main>
  );
}
