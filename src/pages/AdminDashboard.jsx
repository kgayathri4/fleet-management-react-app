import React,{useState,useCallback} from "react";
import FleetCard from "../components/FleetCard";

const AdminDashboard = () => {
    const [fleets, setFleets] = useState([]);
    const [formData, setFormData] = useState({
        regNo:"",
        category:"",
        driver:"",
        status:"Available"
    });
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const addFleet = () => {
        const {regNo, category, driver} = formData;
        if(!regNo || !category || !driver){
            alert("All fields are required");
            return;
        }
        setFleets((prev)=> [...prev,{id:Date.now(),...formData},
        ]);
        setFormData({
            regNo:"",
            category:"",
            driver:"",
            status:"Available"
        });
    };
    const updateDriver=useCallback((id)=>{
        const newDriver=prompt("Enter new driver name:");
        if(!newDriver ||!newDriver.trim()){
            return;
        }
        setFleets((prev)=>prev.map((f)=>
        f.id===id ? {...f,driver:newDriver} :f
        ));
    },[]);
    const toggleAvailability=useCallback((id)=>{
        setFleets((prev)=>prev.map((f)=>
        f.id===id ? {...f,status:f.status==="Available" ? "Unavailable" : "Available"} :f
        ));
    },[]);
    const deleteFleet=useCallback((id)=>{
        if(window.confirm("Are you sure?")){
            setFleets((prev)=>prev.filter((f)=>f.id!==id));
        }
    },[]);
    return(
        <div>
            <h2>Admin Dashboard</h2>
            <div style={{display:"flex"}}>
                <div style={{width:"30%"}}>
                    <h3>Add Fleet</h3>
                    <input name="regNo" placeholder="Vehicle Reg No" value={formData.category} onChange={handleChange} />
                    <select name="category" value={formData.category} onChange={handleChange}>
                        <option value="">Select Category</option>
                        <option>Auto</option>
                        <option>Car</option>
                        <option>Truck</option>
                        <option>Bus</option>
                    </select>
                    <input name="driver" placeholder="Driver Name" value={formData.driver} onChange={handleChange} />
                    <select name="status" value={formData.status} onChange={handleChange}>
                        <option>Available</option>
                        <option>Unavailable</option>
                    </select>
                    <button onClick={addFleet}>Add Fleet</button>
                </div>
                <div style={{width:"70%",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"10px"}}>
                    {fleets.map((fleet)=>(
                        <FleetCard
                            key={fleet.id}
                            fleet={fleet}
                            onUpdate={updateDriver}
                            onToggle={toggleAvailability}
                            onDelete={deleteFleet}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
export default AdminDashboard;