
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../components/api";

function Dashboard() {
    const [userdata, setUserdata] = useState("");

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getuserbyId", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
            }
            catch (error) {
                console.log(error.response?.data);
            }
        };

        getdata();
    }, []);

    return (
        <div>
            <h2>User Details</h2>

            <p>Name: {userdata.name}</p>
            <p>Email: {userdata.email}</p>
            <p>Age: {userdata.age}</p>
            <p>Role: {userdata.role}</p>

            <hr />

            <Link to="/user/mytasks">
                <button className="bg-blue-600 text-white p-2 rounded">
                    My Tasks
                </button>
            </Link>
        </div>
    );
}

export default Dashboard;
