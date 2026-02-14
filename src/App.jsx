import { createContext } from "react";
import "./App.css";
import ChildA from "./components/ChildA";
import { useState } from "react";

const UserContext = createContext();

function App() {
  // eslint-disable-next-line no-unused-vars
  const [user, setUser] = useState({ name: "Love" });

  return (
    <div>
      <UserContext.Provider value={user}>
        <ChildA></ChildA>
      </UserContext.Provider>
    </div>
  );
}

export { UserContext };

export default App;
