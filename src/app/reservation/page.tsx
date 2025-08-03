import { Navbar } from "@/layouts/navbar";

export default function ReservationPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="container mx-auto px-4 py-20">
        <h1 className="text-6xl font-black text-center text-gray-900 mb-8">
          Book a <span className="text-red-500">Reservation</span>
        </h1>
        <p className="text-xl text-center text-gray-600 mb-16">
          Reserve your table for the ultimate drip experience
        </p>
        <div className="text-center">
          <p className="text-lg text-gray-500">
            Reservation system coming soon...
          </p>
        </div>
      </div>
    </div>
  );
}
