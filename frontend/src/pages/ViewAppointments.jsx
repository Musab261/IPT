import Loader from "../components/Loader";
import { useEffect, useState } from "react";
import axios from "axios";

function ViewAppointments() {
    const [loading, setLoading] = useState(false);
    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const res = await axios.get("/api/appointments");
            setAppointments(res.data);
        } catch (error) {
            alert("Error fetching appointments");
        }
        setLoading(false);
    };


    const handleDelete = async (id) => {
        if (window.confirm("Delete this appointment?")) {
            await axios.delete(`/api/appointments/${id}`);
            fetchAppointments();
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    return (
        <div className="container">
            <h2>All Appointments</h2>
            <div className="table-wrapper">
                {loading ? (
                    <Loader />
                ) : (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Date</th>
                                    <th>Time</th>
                                    <th>Message</th>
                                    <th>Created</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((a) => (
                                    <tr key={a._id}>
                                        <td>{a.name}</td>
                                        <td>{a.email}</td>
                                        <td>{a.phone}</td>
                                        <td>{a.date}</td>
                                        <td>{a.time}</td>
                                        <td>{a.message}</td>
                                        <td>{new Date(a.createdAt).toLocaleString()}</td>
                                        <td>
                                            <button onClick={() => handleDelete(a._id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ViewAppointments;
