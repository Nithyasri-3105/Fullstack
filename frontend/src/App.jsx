
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Login from "./pages/login";
import Settings from "./pages/settings";
import Dashboard from "./pages/dashboard";
import Clients from "./pages/clients";
import Calendar from "./pages/calendar";
import Team from "./pages/team";
import Register from "./pages/register";

// Admin
import Admin from "./pages/Admin/adminlayout";
import Adminsettings from "./pages/Admin/settings";
import Admindashboard from "./pages/Admin/dashboard";
import CreateTask from "./pages/Admin/createtask";
import AllTasks from "./pages/Admin/AllTasks";
import CreateProject from "./pages/Admin/CreateProject";
import AllProjects from "./pages/Admin/AllProjects";
import Details from "./pages/Admin/userdetails";
import CreateTeam from "./pages/Admin/CreateTeam";
import AllTeams from "./pages/Admin/AllTeams";


// User


import UserDashboard from "./pages/dashboard";
import MyTasks from "./pages/mytasks";
import MyProjects from "./pages/MyProjects";

function App() {

    return (
        <BrowserRouter>
            <Routes>

                {/* Common Routes */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/team" element={<Team />} />
                <Route path="/settings" element={<Settings />} />

                {/* User Routes */}
                <Route path="/user" element={<UserDashboard />}>
                    <Route path="mytasks" element={<MyTasks />} />
                    <Route path="myprojects" element={<MyProjects/>} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin" element={<Admin />}>
                    <Route path="dashboard" element={<Admindashboard />} />
                    <Route path="createtask" element={<CreateTask />} />
                    <Route path="alltasks" element={<AllTasks />} />
                    <Route path="createproject" element={<CreateProject />} />
                    <Route path="allprojects" element={<AllProjects />} />
                    <Route path="createteam" element={<CreateTeam />} />
                    <Route path="userdetails" element={<Details />} />
                    <Route path="allteams" element={<AllTeams />} />
                    <Route path="adminsettings" element={<Adminsettings />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
