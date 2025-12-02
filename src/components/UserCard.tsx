import type { User } from "../types/User";

interface Props{
    user:User;
    onDelete:(id:number)=>void;
}

export default function UserCard({user,onDelete}:Props){
    return(
        <div
            style={{
                border:"1px solid #ddd",
                borderRadius:"12px",
                padding:"16px",
                display:"flex",
                alignItems:"center",
                gap:"20px",
                background: "#fff",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)"
            }}
        >
            <img
                src={user.image}
                alt = {user.firstName}
                style={{
                    width:"80px",
                    height:"80px",
                    borderRadius:"50%",
                    objectFit:"cover",
                }}
            />  
            <div style={{flex:"1"}}>
                <h3 style={{margin:0}}>
                    {user.firstName} {user.lastName}
                </h3>
                <p style={{margin:"0", color:"#555"}}>{user.email}</p>
            </div>

            <button
                onClick={()=>onDelete(user.id)}
                style={{ background: "red", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" }}>
                Delete
                </button>
        </div>
    );
}
