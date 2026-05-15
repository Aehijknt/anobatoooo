import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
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

      <div className="max-w-4xl mx-auto py-20 text-center">
        <h3
          className="text-6xl mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#B8860B",
          }}
        >
          Visit Us
        </h3>

        <div className="grid md:grid-cols-3 gap-10 mt-16">
          <div>
            <MapPin
              className="w-8 h-8 mx-auto mb-4"
              style={{ color: "#B8860B" }}
            />

            <p style={{ color: "#6B5A47" }}>
              123 Heritage Boulevard
            </p>
          </div>

          <div>
            <Phone
              className="w-8 h-8 mx-auto mb-4"
              style={{ color: "#B8860B" }}
            />

            <p style={{ color: "#6B5A47" }}>
              +1 (555) 123-4567
            </p>
          </div>

          <div>
            <Mail
              className="w-8 h-8 mx-auto mb-4"
              style={{ color: "#B8860B" }}
            />

            <p style={{ color: "#6B5A47" }}>
              reservations@rmkhotel.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}