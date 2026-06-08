import { getActiveUserId } from "./travelData";

const BOOKING_DATA_KEY = "lifeMapBookingData";

const getBookingStore = () => {
  try {
    const raw = localStorage.getItem(BOOKING_DATA_KEY);
    if (!raw) {
      const initial = {};
      localStorage.setItem(BOOKING_DATA_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      throw new Error("Invalid booking store");
    }

    return parsed;
  } catch {
    const initial = {};
    localStorage.setItem(BOOKING_DATA_KEY, JSON.stringify(initial));
    return initial;
  }
};

const saveBookingStore = (store) => {
  localStorage.setItem(BOOKING_DATA_KEY, JSON.stringify(store));
};

export const getRideBookings = () => {
  const store = getBookingStore();
  const userId = getActiveUserId();
  return (store[userId] || []).slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
};

const defaultBookingStatus = "Scheduled";

export const addRideBooking = (booking) => {
  const store = getBookingStore();
  const userId = getActiveUserId();
  const userBookings = store[userId] || [];

  const newBooking = {
    id: Date.now(),
    destination: booking.destination || "Unknown",
    pickupLocation: booking.pickupLocation || "Unknown",
    date: booking.date || new Date().toISOString().split("T")[0],
    seats: Number(booking.seats) || 1,
    vehicleType: booking.vehicleType || "Standard Scooter",
    tripType: booking.tripType || "One-way",
    estimatedFare: booking.estimatedFare || 0,
    status: booking.status || defaultBookingStatus,
    notes: booking.notes || "",
    createdAt: new Date().toISOString(),
  };

  store[userId] = [newBooking, ...userBookings];
  saveBookingStore(store);
  return newBooking;
};

export const updateRideBooking = (updatedBooking) => {
  const store = getBookingStore();
  const userId = getActiveUserId();
  const userBookings = store[userId] || [];

  store[userId] = userBookings.map((booking) =>
    booking.id === updatedBooking.id
      ? { ...booking, ...updatedBooking }
      : booking
  );

  saveBookingStore(store);
  return store[userId];
};

export const deleteRideBooking = (bookingId) => {
  const store = getBookingStore();
  const userId = getActiveUserId();
  store[userId] = (store[userId] || []).filter((item) => item.id !== bookingId);
  saveBookingStore(store);
  return store[userId];
};
