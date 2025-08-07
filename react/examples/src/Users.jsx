import { useParams } from "react-router-dom";

const Users = () => {
    const { username } = useParams();
  return (
    <div>
        <span>Accessing Dynamic paramas value {username}</span>
    </div>
  )
}

export default Users;