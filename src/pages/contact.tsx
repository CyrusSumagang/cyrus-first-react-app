import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
          <p className="text-gray-600 mb-8">
            Feel free to reach out through any of the channels below!
          </p>

          <div className="space-y-3 text-gray-700">
            <p>📧 Email: cyrussumagang6@gmail.com</p>
            <p>📱 Phone: +63 9062128604</p>
            <p>📍 Location: Cebu City, Philippines</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}