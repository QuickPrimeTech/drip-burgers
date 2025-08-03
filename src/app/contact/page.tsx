import { Navbar } from "@/layouts/navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-6xl font-black text-center text-gray-900 mb-8">
          Get in <span className="text-orange-500">Touch</span>
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          We&apos;d love to hear from you
        </p>
        <div className="text-center">
          <p className="text-lg text-gray-500">
            Contact content coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
