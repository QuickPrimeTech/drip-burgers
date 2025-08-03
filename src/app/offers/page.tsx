import { Navbar } from "@/layouts/navbar";

export default function OffersPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-6xl font-black text-center text-gray-900 mb-8">
          Special <span className="text-orange-500">Offers</span>
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          Don&apos;t miss out on our amazing deals and promotions
        </p>
        <div className="text-center">
          <p className="text-lg text-gray-500">Offers content coming soon...</p>
        </div>
      </div>
    </div>
  );
}
