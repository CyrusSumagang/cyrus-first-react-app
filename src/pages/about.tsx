import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-9xl font-bold mb-4">About Me</h2>
            <p className="text-gray-600 mb-4">
              Hi, I'm Cyrus! I'm someone who loves staying active and exploring the outdoors — whether that's hitting the court for a game of basketball, rallying on the pickleball court, or hiking up a new trail to catch a great view. I built this site as I'm learning React, and I'm excited to keep growing my skills while sharing a bit about who I am and what I enjoy.
            </p>
          </div>

          <img
            src="/aboutme.jpg"
            alt="Profile"
            className="w-100 h-100 object-cover shrink-0 rounded-lg"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}