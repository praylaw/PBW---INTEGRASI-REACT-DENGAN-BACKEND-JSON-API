import React, { useEffect, useState } from "react";
import axios from "axios";
import List from "./List";
import logo from "./logo.svg"; // taruh logo di folder src

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/contacts")
      .then((res) => {
        setContacts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="container mt-4">
      
      {/* HEADER LOGO */}
      <div className="text-center mb-4">
        <img src={logo} alt="logo" width="120" />
        <h3 className="mt-2">Daftar Kontak</h3>
        <hr />
      </div>

      {/* LIST DATA */}
      <List contacts={contacts} />
    </div>
  );
}

export default App;