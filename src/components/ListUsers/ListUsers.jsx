import { useState, useEffect } from "react";
import CardUser from "../CardUser/CardUser";
import styles from "./ListUsers.module.css";
import { Link } from "react-router";
import axios from "axios";

// TODO : llevar esta logica a la page USER
// CREAR CON ESTA LOGICA UN CUSTOM HOOK
// RESOLVER LOS ESTILOS DE CSS QUE EL PROFE NO PUDO RESOLVER!

const ListUsers = () => {
  const [dataUsers, setDataUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/users/",
        );
        setDataUsers(res.data);
      } catch (error) {
        setError("Something went bad");
        console.log("Something went bad");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>List Users</h2>
      <div className={styles.gridusers}>
        {dataUsers.map((user) => (
          <Link
            to={`user/${user.id}`}
            style={{ textDecoration: "none" }}
            key={user.id}
          >
            <CardUser data={user} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ListUsers;
