import { Helmet } from "react-helmet-async";

const rooms = [
  { name: "Deluxe Room", price: "₹5000 / night", img: "/images/room1.webp" },
  { name: "Luxury Suite", price: "₹8000 / night", img: "/images/room2.webp" },
  { name: "Cottage", price: "₹6000 / night", img: "/images/room3.webp" },
];

export default function Rooms() {
  return (
    <>
      <Helmet>
        <title>Rooms & Tariffs | Hill Resort</title>
        <meta
          name="description"
          content="Choose from Deluxe Rooms, Luxury Suites, and cozy Cottages at Hill Resort. Affordable luxury in the mountains."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-10">Rooms & Tariffs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={room.img}
                alt={room.name}
                className="h-60 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{room.name}</h3>
                <p className="text-gray-600 mt-2">{room.price}</p>
                <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
