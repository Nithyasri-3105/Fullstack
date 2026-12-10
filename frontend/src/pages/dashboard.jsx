import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import API from "../components/api";

function UserDashboard() {
    const [userdata, setUserdata] = useState({});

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
                console.log(error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <div className="p-4">

            <h2 className="text-2xl font-bold mb-4">
                User Dashboard
            </h2>

            <h3 className="text-lg font-semibold">User Details</h3>

            <p>Name: {userdata.name}</p>
            <p>Email: {userdata.email}</p>
            <p>Age: {userdata.age}</p>
            <p>Role: {userdata.role}</p>

            <hr className="my-4" />

            <div className="flex gap-3">

                <Link to="/user/mytasks">
                    <button className="bg-blue-600 text-white p-2 rounded">
                        My Tasks
                    </button>
                </Link>

                <Link to="/user/myprojects">
                    <button className="bg-green-600 text-white p-2 rounded">
                        My Projects
                    </button>
                </Link>

            </div>

            <hr className="my-4" />

            {/* Nested pages will display here */}
            <Outlet />

        </div>
    );
}

export default UserDashboard;