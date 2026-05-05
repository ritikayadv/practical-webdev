import { useContext } from "react";
import { MyContext } from "../context/MyContext";
import Child from "./Child";

const Parent = () => {
  const { updateUser } = useContext(MyContext);

  return (
    <div className="box">
      <h2>Parent Component</h2>
      <button onClick={updateUser}>Update Context Data</button>

      <Child />
    </div>
  );
};

export default Parent;