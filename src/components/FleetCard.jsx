import React from "react";
const FleetCard=({fleet,onUpdate,onToggle,onDelete})=>{
    console.log("Rendered",fleet.regNo);
    return(
        <div style={{border:"1px solid black",padding:"10px"}}>
            <img src="https://via.placeholder.com/150" alt="vehicle" width="100%"/>
            <p><b>Reg No:</b> {fleet.regNo}</p>
            <p><b>Category:</b> {fleet.category}</p>
            <p><b>Driver:</b> {fleet.driver}</p>
            <p><b>Status:</b> {fleet.status}</p>
            <button onClick={()=>onUpdate(fleet.id)}>Update Driver</button>
            <button onClick={()=>onToggle(fleet.id)}>
                Change Availability
            </button>
            <button onClick={()=>onDelete(fleet.id)}>Delete</button>
        </div>
    )
};
export default React.memo(FleetCard);