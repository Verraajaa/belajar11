// import SearchPet from "./components/SearchPets";

// function App() {
//   return(
//     <div>
//       <SearchPet/>
//     </div>
//   );
// }

// export default App;
import Sidebar from "./components/Sidebar";

import "./App.css";
import Header from "./components/Header";
import Card from "./components/Card";
import Overview from "./components/Overview";
import Appointment from "./components/Appointment";
import Pet from "./components/Pet";
import Actions from "./components/Actions";
import { useState } from "react";
import Pets from "./pages/Pets";

function App() {
  const [curretPage, setCurretPage] = useState("Dashboard");
  const [search, setSearch] = useState("");

  return(
    <div className="app">
      <Sidebar 
        activePage={curretPage}
        onNavigate={setCurretPage}
      />

      <div className="main-content">
        <Header search={search} setSearch={setSearch} />

        {curretPage === "Dashboard" ? (
          <>
          <div className="main-judul">
            <h1>Welcome to PawCare! 🐾</h1>
            <p>Pet Clinic Management Dashboard</p>
        </div>
        
        <Card />
        <div className="tengah">
          <Overview />
          <Appointment />
        </div>
        <div className="terakhir">
          <Pet />
          <Actions />
        </div>
        </>
        ) : curretPage === "Pets" ? (
          <Pets search={search} />
        ) : null}
        
      </div>
    </div>
  );
}

export default App;