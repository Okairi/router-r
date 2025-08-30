import { Link } from "react-router-dom";

export const HomePage = () => {
  return (
    <div>
      <h1>aPP</h1>

      <Link to={"/users"}>Usuarios</Link>
    </div>
  );
};
