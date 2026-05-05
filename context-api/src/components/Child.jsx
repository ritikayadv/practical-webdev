import { useContext } from "react";
import { MyContext } from "../context/MyContext";

const Child = () => {
  const { user } = useContext(MyContext);

  return (
    <div className="box">
      <h3>Child Component</h3>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p>
    </div>
  );
};

export default Child;