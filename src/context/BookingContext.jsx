import {
  createContext,
  useContext,
  useState,
} from "react";
import { useAuth } from "./AuthContext";
import { getFromStorage, saveToStorage } from "../utils/storageUtils";

const BookingContext = createContext();

export function BookingProvider({
  children,
}) {
  const { user } = useAuth();
  const [bookingData, setBookingData] =
    useState(null);

  const createBooking = (data) => {
    setBookingData(data);
  };

  const confirmBooking = (
    paymentDetails = {}
  ) => {
    if (!bookingData) {
      return null;
    }

    const booking = {
      ...bookingData,

      userId: user?.id,

      id:
        "BK" +
        Date.now()
          .toString()
          .slice(-8) +
        Math.floor(Math.random() * 1000),

      bookingDate:
        new Date().toLocaleString(),

      status: "Confirmed",

      paymentMethod:
        paymentDetails.paymentMethod ||
        "Unknown",

      paymentStatus: paymentDetails.paymentStatus || "Pending",

      transactionId:
        paymentDetails.transactionId ||
        "",
    };

    const existingBookings = getFromStorage("hotelBookings", []);

    const updatedBookings = [
      booking,
      ...existingBookings,
    ];

    saveToStorage("hotelBookings", updatedBookings);
    setBookingData(null);

    return booking;
  };

  const clearBooking = () => {
    setBookingData(null);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        setBookingData,
        createBooking,
        confirmBooking,
        clearBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
