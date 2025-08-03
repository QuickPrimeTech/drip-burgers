import { Navbar } from "@/layouts/navbar";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-6xl font-black text-center text-gray-900 mb-8">
          Our <span className="text-orange-500">Menu</span>
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          Discover our signature drip burgers and more
        </p>
        <div className="text-center">
          <p className="text-lg text-gray-500">Menu content coming soon...</p>
        </div>
      </div>
    </div>
  );
}
