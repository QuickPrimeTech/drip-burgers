import { Navbar } from "@/layouts/navbar";

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-6xl font-black text-center text-gray-900 mb-8">
          <span className="text-orange-500">Order</span> Now
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          Get your drip burgers delivered fresh and hot
        </p>
        <div className="text-center">
          <p className="text-lg text-gray-500">
            Ordering system coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
