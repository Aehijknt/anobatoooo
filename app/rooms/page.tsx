import Link from "next/link";

export default function RoomsPage() {
  return (
    <div
      className="min-h-screen pt-24 px-6"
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

      <div className="max-w-6xl mx-auto py-20">
        <div className="text-center mb-20">
          <p
            className="text-sm tracking-widest uppercase mb-3"
            style={{ color: "#8B7355" }}
          >
            Accommodations
          </p>

          <h3
            className="text-6xl mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#B8860B",
            }}
          >
            Refined Comfort
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <Link href="/rooms/deluxe-suite">
            <div className="text-center cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1774175927628-40e82ee8fe13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Deluxe Suite"
                className="w-full aspect-[4/3] object-cover border-4 mb-6"
              />

              <h4
                className="text-3xl mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#B8860B",
                }}
              >
                Deluxe Suite
              </h4>
            </div>
          </Link>

          <Link href="/rooms/executive-room">
            <div className="text-center cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1766928210443-0be92ed5884a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Executive Room"
                className="w-full aspect-[4/3] object-cover border-4 mb-6"
              />

              <h4
                className="text-3xl mb-3"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#B8860B",
                }}
              >
                Executive Room
              </h4>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}