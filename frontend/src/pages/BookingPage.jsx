import Loader from "../components/Loader";
import { useState } from "react";
import axios from "axios";

function BookingPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const handleChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post("/api/appointments", formData);
            setSuccess("Appointment booked successfully!");
            setFormData({
                name: "",
                email: "",
                phone: "",
                date: "",
                time: "",
                message: "",
            });
        } catch (error) {
            alert("Error booking appointment");
        }
        setLoading(false);
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit} className="form">
                <h2>Book Appointment</h2>
                {success && <div className="success">{success}</div>}
                <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
                <input name="date" type="date" value={formData.date} onChange={handleChange} required />
                <input name="time" type="time" value={formData.time} onChange={handleChange} required />
                <textarea name="message" placeholder="Message (Optional)" value={formData.message} onChange={handleChange} />
                <button type="submit" disabled={loading}>
                    {loading ? <div className="spinner-small"></div> : "Book Appointment"}
                </button>
            </form>
        </div>
    );
}

export default BookingPage;
