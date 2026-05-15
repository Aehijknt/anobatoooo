//import Image from "next/image";

import Link from "next/link";

export default function HomePage() {
  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#F5F1E8",
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      {/* Navbar */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{
          backgroundColor: "rgba(245, 241, 232, 0.95)",
          borderColor: "#B8860B",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <h1
            className="text-2xl tracking-wide"
            style={{
              color: "#B8860B",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            RMK Hotel & Resort
          </h1>

          <div className="flex gap-8">
            <Link href="/" style={{ color: "#8B7355" }}>
              Home
            </Link>

            <Link href="/rooms" style={{ color: "#8B7355" }}>
              Rooms
            </Link>

            <Link href="/dining" style={{ color: "#8B7355" }}>
              Dining
            </Link>

            <Link href="/contact" style={{ color: "#8B7355" }}>
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl text-center">
          <p
            className="text-sm tracking-widest uppercase mb-6"
            style={{ color: "#8B7355" }}
          >
            RMK Hotel & Resort and Event Center
          </p>

          <h2
            className="mb-4 leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "6rem",
              color: "#B8860B",
            }}
          >
            RMK
          </h2>

          <p
            className="text-2xl mb-8 tracking-widest"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#8B7355",
            }}
          >
            HOTEL & RESORT
          </p>

          <div
            className="w-48 h-px mx-auto mb-8"
            style={{ backgroundColor: "#B8860B" }}
          />

          <p
            className="text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
            style={{ color: "#6B5A47" }}
          >
            Experience timeless elegance and exquisite hospitality in a
            setting where tradition meets refined luxury.
          </p>

          <button
            className="px-10 py-4 text-sm tracking-widest uppercase border-2"
            style={{
              backgroundColor: "#B8860B",
              color: "#F5F1E8",
              borderColor: "#B8860B",
            }}
          >
          <Link href="/rooms">
            Reserve Your Stay
          </Link>
          </button>
        </div>
      </section>
    </div>
  );
}