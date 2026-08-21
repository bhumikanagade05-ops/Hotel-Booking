export const calculateNights = (
  checkIn,
  checkOut
) => {
  if (!checkIn || !checkOut) {
    return 1;
  }

  const start = new Date(checkIn);
  const end = new Date(checkOut);

  const difference =
    end.getTime() - start.getTime();

  const nights = Math.ceil(
    difference / (1000 * 60 * 60 * 24)
  );

  return nights > 0 ? nights : 1;
};

export const calculateBookingPrice = ({
  roomPrice,
  nights,
  rooms,
}) => {
  const subtotal =
    roomPrice * nights * rooms;

  const taxes = Math.round(
    subtotal * 0.12
  );

  const serviceFee = 500;

  const total =
    subtotal + taxes + serviceFee;

  return {
    subtotal,
    taxes,
    serviceFee,
    total,
  };
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat(
    "en-IN",
    {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }
  ).format(amount);
};

export const getTodayString = () => {
  const today = new Date();
  const offset = today.getTimezoneOffset();
  return new Date(today.getTime() - offset * 60 * 1000)
    .toISOString()
    .split("T")[0];
};