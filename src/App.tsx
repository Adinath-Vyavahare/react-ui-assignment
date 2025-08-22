import { useState } from "react";
import InputField from "./components/InputField/InputField";
import DataTable from "./components/DataTables/DataTable";
import type { Column } from "./components/DataTables/DataTable";;


type User = { id: number; name: string; age: number; city: string };

function App() {
  const [username, setUsername] = useState("Adi");
  const [password, setPassword] = useState("");

  const users: User[] = [
    { id: 1, name: "Adi", age: 22, city: "Ahmednagar" },
    { id: 2, name: "Ravi", age: 28, city: "Pune" },
    { id: 3, name: "Neha", age: 25, city: "Mumbai" },
  ];

  const columns: Column<User>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
    { key: "city", title: "City", dataIndex: "city" },
  ];

  // Password validation rules
  const validatePassword = (pwd: string): string => {
    if (!pwd) return "Password is required";
    if (pwd.length < 6) return "Password must be at least 6 characters";
    if (!/[A-Z]/.test(pwd)) return "Password must have at least 1 uppercase letter";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) return "Password must have at least 1 special character";
    return "";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-10">
      {/* InputField demo */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold">InputField Component</h2>

        {/* Username with clear + validation */}
        <InputField
          label="Username"
          placeholder="Enter username"
          value={username}
          onChange={setUsername}
          allowClear
          error={username === "" ? "Username is required" : ""}
        />

        {/* Password with toggle + rules */}
        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={setPassword}
          passwordToggle
          error={validatePassword(password)}
        />
      </div>

      {/* DataTable demo */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold">Users Table</h2>

        {/* Normal table */}
        <DataTable
          data={users}
          columns={columns}
          selectable
          multiple
          onRowSelect={(rows) => console.log("Selected:", rows)}
        />

        {/* Loading example */}
        <DataTable data={[]} columns={columns} loading />
      </div>
    </div>
  );
}

export default App;
