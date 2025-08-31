import axios from "axios";
import React from "react";
import { useState } from "react";
import "./Create.scss";
const Create = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    url: "",
    number: "",
    date: "",
  });
  const { name, number, url, email, date, phone } = formData;
  async function add() {
    if (!name || !number || !url || !date || !phone || !email) {
      alert("Pole ZapolNyt");
    } else {
      axios.post(
        "https://api-crud.elcho.dev/api/v1/d78c2-1ced0-d3a2f/exam",
        formData
      );
      alert("add");
    }
    setFormData({
      name: "",
      email: "",
      phone: "",
      url: "",
      number: "",
      date: "",
    });
  }

  console.log(formData);

  return (
    <div className="container create">
      <div className="create--form">
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="name"
          type="text"
          value={name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="url"
          type="text"
          value={url}
          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="data"
          type="text"
          value={date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="email"
          type="text"
          value={email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="phone"
          type="text"
          value={phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />{" "}
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="number"
          type="text"
          value={number}
          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
        />
        <button onClick={add}>add</button>
      </div>
    </div>
  );
};

export default Create;
