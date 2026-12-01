import { useState } from "react";
import { useEffect } from "react";
import API from "../../components/api";

function Admindashboard() {
    const [userdata, setUserdata] = useState([])
    useEffect(() => {
        const getdata = async () => {
            try {
                const response = await API.get("/api/users/getusers");
                if (response.data.success === true) {
                    setUserdata(response.data.data)
                }
                else {
                    console.log(response.data.message)
                }
            }
            catch (error) {
                console.error(error.response.data)
            }
        };
        getdata();
    }, [])

    return (
        
            <table>
                <thead>
                    <tr>
                    <th>s.no</th>
                    <th>userid</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id}>
                            <td>{index + 1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>

                        </tr>

                    ))}
                </tbody>
            </table>
        
    );
}

export default Admindashboard;