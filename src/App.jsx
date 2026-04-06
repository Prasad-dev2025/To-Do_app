import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import AddToDo from "./components/AddToDo/AddToDo";
import PendingTasks from "./components/PendingTasks/PendingTasks";
import CompletedTasks from "./components/CompletedTasks/CompletedTasks";
import NoPageFound from "./components/NoPageFound";
import { Routes,Route } from "react-router-dom";
import SingleTask from "./components/SingleTask";

export default function App() {
  return (     
      <Routes>
        <Route path="/" element={<AddToDo/>}/>
        <Route path="/task/:id" element={<SingleTask />}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/register" element={<Register />}/>
        <Route path="/pending" element={<PendingTasks />}/>
        <Route path="/completed" element={<CompletedTasks />}/>
        <Route path="*" element={<NoPageFound />}/>
      </Routes>
  );
}