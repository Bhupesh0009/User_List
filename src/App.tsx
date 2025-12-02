import {useEffect,useState} from 'react';
import type { User } from './types/User';
import UserCard from './components/UserCard';
import Pagination from './components/Pagination';

export default function App() { 
  const [users, setUsers] = useState<User[]>([]);
  const[skip,setSkip]=useState(0);
  const limit=10;
  
  const fetchUsers=async()=>{
    const res=await fetch(`https://dummyjson.com/users?skip=10&limit=10`);
    const data=await res.json();
    setUsers(data.users);
  };
  
  useEffect(()=>{
    fetchUsers();
  },[skip]);

  const handleDelete=(id:number)=>{
    setUsers((prevUsers)=>prevUsers.filter((user)=>user.id!==id));
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>User List</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} onDelete={handleDelete} />
        ))}
      </div>

      <Pagination
        onNext={()=> setSkip(skip +10)}
        onPrev={()=> setSkip(skip -10)}
        disableNext={users.length < limit}
        disablePrev={skip === 0}/>
    </div>
  );
}