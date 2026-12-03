import type { Metadata } from "next";
import Link from "next/link";

// Paste the YouTube video ID here (the part after v= in the link).
const VIDEO_ID = "mdXqADRL0r0";
const SKOOL = "https://www.skool.com/master-builder-arabic-lab-7688";

export const metadata: Metadata = {
  title: "Free Arabic Reading Lessons | GlowDesk",
  description:
    "Free beginner Arabic reading lessons 9 to 33 in one video. Free for masjids, weekend schools and classes. The full course of 99 short lessons is on Skool.",
};

const btnPrimary = {
  background: "var(--accent)",
  color: "#fff",
  padding: "14px 28px",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: 15,
  display: "inline-block",
} as const;

const btnGhost = {
  border: "1px solid var(--border)",
  color: "var(--ink)",
  padding: "13px 24px",
  borderRadius: 10,
  fontWeight: 600,
  fontSize: 15,
  display: "inline-block",
} as const;

const card = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 16,
  padding: "32px",
  marginBottom: 20,
} as const;

export default function LessonsPage() {
  return (
    <div style={{ background: "var(--bg)", color: "var(--ink)" }}>
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
          padding: "0 5vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 60,
        }}
      >
        <Link
          href="/"
          className="font-display"
          style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}
        >
          Glow<span style={{ color: "var(--accent)" }}>Desk</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 14 }}>
          <Link href="/learn" style={{ color: "var(--ink-2)" }}>
            Curriculum
          </Link>
          <Link href="/pricing" style={{ color: "var(--ink-2)" }}>
            Pricing
          </Link>
          <a
            href={SKOOL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "var(--ink)",
              color: "var(--bg)",
              padding: "8px 20px",
              borderRadius: 8,
              fontWeight: 600,
            }}
          >
            Join on Skool →
          </a>
        </div>
      </nav>

      <main style={{ maxWidth: 880, margin: "0 auto", padding: "60px 5vw 80px" }}>
        <p
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: 16,
          }}
        >
          Free video lessons
        </p>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Learn to read Arabic, one short lesson at a time
        </h1>
        <p
          style={{
            fontSize: 18,
            color: "var(--ink-2)",
            lineHeight: 1.7,
            maxWidth: 640,
            marginBottom: 32,
          }}
        >
          Lessons 9 to 33 in a single video, free to watch and free to use in
          your masjid or class. Taught by an Arabic teacher with 15+ years in
          the classroom.
        </p>

        {VIDEO_ID ? (
          <div
            style={{
              position: "relative",
              paddingTop: "56.25%",
              background: "#000",
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid var(--border)",
              marginBottom: 16,
            }}
          >
            <iframe
              title="Arabic reading lessons 9 to 33"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              allow="accelerometer; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>
        ) : (
          <div
            style={{
              ...card,
              textAlign: "center",
              marginBottom: 16,
              borderColor: "var(--accent)",
            }}
          >
            <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.7 }}>
              The video is being uploaded. Join the community on Skool and
              you will get the lessons the moment they are up.
            </p>
            <div style={{ marginTop: 16 }}>
              <a href={SKOOL} target="_blank" rel="noopener noreferrer" style={btnPrimary}>
                Join Master Builder Arabic Lab
              </a>
            </div>
          </div>
        )}
        <p style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 48 }}>
          Chapters for each lesson are listed in the video description.
        </p>

        <section style={card}>
          <h2
            className="font-display"
            style={{ fontSize: 24, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}
          >
            Want the whole course?
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 18 }}>
            The full reading course is 99 short lessons. Members of Master
            Builder Arabic Lab get every lesson, 12 live classes a month, and
            direct access to the teacher.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={SKOOL} target="_blank" rel="noopener noreferrer" style={btnPrimary}>
              Join Master Builder Arabic Lab
            </a>
            <Link href="/learn" style={btnGhost}>
              Try the free drills first
            </Link>
          </div>
        </section>

        <section style={card}>
          <h2
            className="font-display"
            style={{ fontSize: 24, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.01em" }}
          >
            For masjids and weekend schools
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 14 }}>
            You are welcome to play these lessons in your classes. If you would
            like the full set of 99 lessons for your masjid&apos;s use, get in
            touch and I will reply within a day or two.
          </p>
          <ul
            style={{
              fontSize: 15,
              color: "var(--ink-2)",
              lineHeight: 1.9,
              paddingLeft: 20,
              marginBottom: 18,
              listStyle: "disc",
            }}
          >
            <li>Lessons 9 to 33 are free to use in your classes</li>
            <li>The full set is available for masjid use on request</li>
          </ul>
          <a
            href="mailto:hello@glowdesk.io?subject=Masjid%20request%3A%20Arabic%20reading%20lessons"
            style={btnGhost}
          >
            Email about masjid use
          </a>
        </section>

        <p
          style={{
            fontSize: 14,
            color: "var(--ink-2)",
            borderLeft: "3px solid var(--accent)",
            padding: "8px 14px",
            background: "var(--surface)",
            lineHeight: 1.7,
          }}
        >
          These lessons are shared as an amanah (a trust). Please play them
          from this page or the video link rather than copying and
          re-uploading them.
        </p>
      </main>

      <footer
        style={{
          padding: "40px 5vw",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <p style={{ fontSize: 13, color: "var(--ink-2)" }}>
          © 2026 GlowDesk LLC · Melbourne, FL
        </p>
        <div style={{ display: "flex", gap: 24, fontSize: 13, color: "var(--ink-2)" }}>
          <Link href="/learn">Curriculum</Link>
          <Link href="/pricing">Pricing</Link>
          <a href={SKOOL} target="_blank" rel="noopener noreferrer">
            Skool community
          </a>
          <a href="mailto:hello@glowdesk.io">hello@glowdesk.io</a>
        </div>
      </footer>
    </div>
  );
}
