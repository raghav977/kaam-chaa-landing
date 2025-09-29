"use client";

import { useEffect, useState } from "react";
import HeaderNavbar from "@/app/landingpagecomponents/components/HeaderNavbar";

import { useRouter } from "next/navigation";

export default function MyBookingsPage() {
    const router = useRouter(); 
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/bids/user", {
          credentials: "include", 
        });
        const data = await res.json();
        if (data.status === "success") {
          setBookings(data.message);
        }
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);


  const handleNegotiationRoom = (bookingId) => {
    router.push(`/user/bookings/${bookingId}`);
  }

  return (
    <div>
      <HeaderNavbar />
      <div className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

        {loading ? (
          <p className="text-gray-600">Loading your bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="text-gray-600">You have no bookings yet.</p>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="border rounded-xl p-4 shadow-md hover:shadow-lg transition"
              >
                {/* Service Info */}
                <h2 className="text-lg font-semibold">
                  {booking.ServiceProviderService?.Service?.name || "Service"}
                </h2>
                <p className="text-sm text-gray-500">
                  Status:{" "}
                  <span className="capitalize font-medium">
                    {booking.status}
                  </span>
                </p>

                {/* Schedule */}
                {booking.ServiceSchedule && (
                  <p className="mt-2 text-sm text-gray-600">
                    {booking.ServiceSchedule.day_of_week} •{" "}
                    {booking.ServiceSchedule.start_time.slice(0, 5)} -{" "}
                    {booking.ServiceSchedule.end_time.slice(0, 5)}
                  </p>
                )}

                {/* Package */}
                {booking.Package && (
                  <p className="mt-1 text-sm text-gray-600">
                    Package: {booking.Package.name} (${booking.Package.price})
                  </p>
                )}

                {/* Bids */}
                <div className="mt-3">
                  <h3 className="font-medium text-sm">Bids:</h3>
                  {booking.Bids.length === 0 ? (
                    <p className="text-gray-500 text-sm">No bids yet</p>
                  ) : (
                    <ul className="space-y-1 mt-1">
                      {booking.Bids.map((bid) => (
                        <li
                          key={bid.id}
                          className="flex justify-between items-center text-sm border rounded-md px-2 py-1"
                        >
                          <span>Amount: ${bid.bidAmount}</span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs ${
                              bid.status === "accepted"
                                ? "bg-green-100 text-green-700"
                                : bid.status === "rejected"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {bid.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Negotiation Room Placeholder */}
                <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700" onClick={() => handleNegotiationRoom(booking.id)}>
                  Open Negotiation Room
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
// 