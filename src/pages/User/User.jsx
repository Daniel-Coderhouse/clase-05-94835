import { useState, useEffect } from "react";
import { useParams } from "react-router";
import CardUser from "../../components/CardUser/CardUser";

const User = () => {
  const { id } = useParams();
  const [dataUser, setDataUser] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((json) => setDataUser(json));
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        flexDirection: "column",
        textAlign: "center",
      }}
    >
      <h2>User Details Page</h2>

      <CardUser data={dataUser}>
        <div>
          <p>{dataUser?.address?.city}</p>
          <p>{dataUser?.email}</p>
        </div>
      </CardUser>
    </div>
  );
};

export default User;
