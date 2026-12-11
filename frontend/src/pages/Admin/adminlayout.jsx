import { Link, Outlet } from "react-router-dom";
function Admin() {
    return ( 
        <div>
            <p>Welcome to admin layout</p>
            <nav>
                <Link to={"/admin/dashboard"}>Dashboard</Link>
                <Link to="/admin/createtask">Create Task</Link>
                <Link to="/admin/createproject">Create Project</Link>
                <Link to="/admin/allprojects">All Projects</Link>
                <Link to="/admin/alltasks">All Tasks</Link>
                <Link to="/admin/createteam">Create Team</Link>
<Link to="/admin/allteams">View Teams</Link>
                <Link to={"/admin/userdetails"}>details</Link>
                <Link to={"/admin/adminsettings"}>settings</Link>
            </nav>
            <Outlet/>
        </div>
     );
}

export default Admin;