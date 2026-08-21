import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingSummary from "../components/BookingSummary";
import EmptyState from "../components/EmptyState";
import { useBooking } from "../context/BookingContext";

function Payment() {
  const { bookingData, confirmBooking } = useBooking();
  const navigate = useNavigate();
  const [method, setMethod] = useState("Card");
  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({ cardName: "", cardNumber: "", expiry: "", cvv: "", upiId: "" });
  const [error, setError] = useState("");

  if (!bookingData?.guest) return <section className="section"><div className="container"><EmptyState title="Booking details missing" message="Add guest details before making a payment." buttonText="Go to booking" buttonLink="/booking" /></div></section>;

  const submit = (event) => {
    event.preventDefault();
    setError("");
    if (method === "Card" && (!form.cardName.trim() || !form.cardNumber.trim() || !form.expiry.trim() || !form.cvv.trim())) {
      setError("Please complete the demo card fields.");
      return;
    }
    if (method === "UPI" && !form.upiId.trim()) {
      setError("Please enter any demo UPI ID.");
      return;
    }
    setProcessing(true);
    const booking = confirmBooking({ paymentMethod: method, paymentStatus: method === "Pay at hotel" ? "Pending" : "Paid", transactionId: method === "Pay at hotel" ? "" : `TXN${Date.now()}` });
    setTimeout(() => navigate(`/booking-confirmation/${booking.id}`, { state: booking, replace: true }), 500);
  };

  return (
    <section className="booking-page section"><div className="container booking-layout">
      <form className="guest-form card payment-form" onSubmit={submit}>
        <h1>Demo Payment</h1><p className="booking-form-subtitle">This is a local demo checkout. No real payment is processed and no database is required.</p>
        <div className="payment-methods">{["Card", "UPI", "Pay at hotel"].map((item) => <label key={item} className={`payment-option ${method === item ? "selected" : ""}`}><input type="radio" name="method" checked={method === item} onChange={() => setMethod(item)} />{item}</label>)}</div>
        {error && <p className="form-error" role="alert">{error}</p>}
        {method === "Card" && <><div className="form-group"><label>Name on card</label><input required value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} /></div><div className="form-group"><label>Demo card number</label><input required inputMode="numeric" maxLength="19" placeholder="Any number, for example 1234" value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: e.target.value })} /></div><div className="payment-fields"><div className="form-group"><label>Demo expiry</label><input required placeholder="Any value" maxLength="5" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} /></div><div className="form-group"><label>Demo CVV</label><input required type="password" inputMode="numeric" maxLength="4" value={form.cvv} onChange={(e) => setForm({ ...form, cvv: e.target.value })} /></div></div></>}
        {method === "UPI" && <div className="form-group"><label>UPI ID</label><input required type="text" placeholder="name@bank" value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} /></div>}
        {method === "Pay at hotel" && <p className="payment-note">Your booking will be held now. Pay the full amount at check-in.</p>}
        <button className="btn btn-primary confirm-btn" type="submit" disabled={processing}>{processing ? "Confirming…" : method === "Pay at hotel" ? "Reserve Booking" : "Pay & Confirm"}</button>
      </form>
      <BookingSummary hotel={bookingData.hotel} room={bookingData.room} roomSelections={bookingData.roomSelections} searchData={bookingData.searchData} />
    </div></section>
  );
}

export default Payment;
