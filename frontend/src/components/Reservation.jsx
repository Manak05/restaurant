import { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
const reservationEndpoint = apiBaseUrl
  ? `${apiBaseUrl}/api/v1/reservation/send`
  : import.meta.env.DEV
    ? "/api/v1/reservation/send"
    : null;

const Reservation = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();

    if (!reservationEndpoint) {
      toast.error("Reservation service is not configured. Please contact the restaurant.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { data } = await axios.post(
        reservationEndpoint,
        { firstName, lastName, email, phone, date, time },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(data.message);

      setFirstName("");
      setLastName("");
      setEmail("");
      setDate("");
      setTime("");
      setPhone("");

      navigate("/success");
    } catch (error) {
      const message = error?.response?.data?.message
        || (error?.response?.status === 404
          ? "Reservation service endpoint was not found."
          : error?.request
            ? "Could not reach the reservation service. Please try again later."
            : "Unable to submit the reservation.");
      toast.error(message);
      console.error("Reservation request failed:", error.message, error.response?.status);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="reservation" id="reservation">
      <div className="reservation-container" data-reveal>
        <div className="reservation-image">
          <img src="/reservation.png" alt="A colorful chicken salad with fresh greens and vegetables" loading="lazy" />
          <div className="reservation-image-caption">
            <span>FROM OUR KITCHEN</span>
            <p>Spice, warmth, and time to savour.</p>
          </div>
        </div>
        <div className="reservation-panel">
          <div className="reservation-form-box">
            <p className="eyebrow">YOUR TABLE IS WAITING</p>
            <h2>Make a <em>reservation.</em></h2>
            <p className="reservation-intro">Tell us a little about your visit and we’ll take it from here.</p>

            <form onSubmit={handleReservation}>
              <div className="form-row">
                <label>
                  <span>First name</span>
                  <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    minLength={3}
                    maxLength={30}
                    required
                  />
                </label>
                <label>
                  <span>Last name</span>
                  <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    minLength={3}
                    maxLength={30}
                    required
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  <span>Date</span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Time</span>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  <span>Email address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Phone number</span>
                  <input
                    type="tel"
                    placeholder="10 digit phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit phone number"
                    maxLength={10}
                    required
                  />
                </label>
              </div>

              <button type="submit" disabled={isSubmitting} aria-live="polite">
                {isSubmitting ? "SENDING REQUEST..." : "REQUEST A TABLE"}
                <span><HiOutlineArrowNarrowRight /></span>
              </button>
              <p className="reservation-disclaimer">Your request is sent directly to the restaurant.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
