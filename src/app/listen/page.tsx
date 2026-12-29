import Link from 'next/link';

export default function ListenPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#f8faf9', fontFamily: 'var(--font-inter, sans-serif)', color: '#1a2e2b' }}>
      <div style={{ background: '#1a7268', padding: '1rem 1.25rem' }}>
        <Link href="/" style={{ color: 'white', textDecoration: 'none', fontSize: 13, opacity: 0.85 }}>
          ← Home
        </Link>
      </div>
      <section style={{ maxWidth: 640, margin: '0 auto', padding: '3rem 1.25rem' }}>
        <p style={{ fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1a7268', marginBottom: 12 }}>
          Thanks for joining the email list
        </p>
        <h1 style={{ fontFamily: 'var(--font-playfair, serif)', fontSize: 'clamp(1.8rem, 5vw, 2.4rem)', lineHeight: 1.25, marginBottom: 16 }}>
          Listen to a chapter
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: '#374151', marginBottom: 28 }}>
          Thank you for joining the list. Please enjoy Mile 2 - Trail Marker to Defining Winning.
        </p>
        <audio controls src="/audio/chapter.mp3" style={{ width: '100%' }}>
          Your browser does not support audio playback.
        </audio>
      </section>
    </main>
  );
}
