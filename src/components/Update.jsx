import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./Create.scss";

const Update = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    url: "",
    number: "",
    date: "",
  });

  const { name, number, url, email, date, phone } = formData;

  async function updateData() {
    if (!name || !number || !url || !date || !phone || !email) {
      alert("Поля не должны быть пустыми!");
      return;
    }

    const payload = {
      ...formData,
      number: Number(number),
      date: date.split("T")[0],
    };

    console.log("Отправляем payload:", payload);

    try {
      const res = await axios.put(
        `https://api-crud.elcho.dev/api/v1/d78c2-1ced0-d3a2f/exam/${id}`,
        payload
      );
      alert("Данные обновлены!");
      console.log("Ответ сервера:", res.data);
    } catch (err) {
      console.error(
        "Ошибка при обновлении:",
        err.response?.data || err.message
      );
      alert("Ошибка при обновлении");
    }
  }

  async function getData() {
    try {
      let res = await axios.get(
        `https://api-crud.elcho.dev/api/v1/d78c2-1ced0-d3a2f/exam/${id}`
      );
      const { _id, ...cleanData } = res.data;
      setFormData(cleanData);
    } catch (err) {
      console.error(err);
      alert("Ошибка загрузки данных");
    }
  }

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
          placeholder="text"
          type="text"
          value={date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="email"
          type="email"
          value={email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="phone"
          type="text"
          value={phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />
        <input
          className="bg-white outline-none w-150 p-10"
          placeholder="text"
          type="text"
          value={number}
          onChange={(e) => setFormData({ ...formData, number: e.target.value })}
        />
        <button onClick={updateData}>Update</button>
      </div>
    </div>
  );
};

export default Update;
