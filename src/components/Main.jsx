import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Main.scss";
const Main = () => {
  const [data, setData] = useState([]);
  async function getData() {
    let res = await axios.get(
      "https://api-crud.elcho.dev/api/v1/d78c2-1ced0-d3a2f/exam"
    );
    setData(res.data.data);
  }

  async function dataDel(id) {
    await axios.delete(
      `https://api-crud.elcho.dev/api/v1/d78c2-1ced0-d3a2f/exam/${id}`
    );
    getData();
  }

  useEffect(() => {
    getData();
  }, []);
  return (
    <div className="container main ">
      <NavLink to={"/add"} className={"bg-[#feaf00]"}>
        ADD NEW STUDENT
      </NavLink>
      <div className="main">
        <div className="main--table">
          <h1>Img</h1>
          <h1>name</h1>
          <h1>date</h1>
          <h1>number</h1>
          <h1>email</h1>
          <h1>phone</h1>
          <h1>actions</h1>
        </div>
        {data.map((el) => (
          <div key={el._id} className="main--table">
            <img src={el.url} alt={el.url} />
            <h1>{el.name}</h1>
            <h1>{el.date}</h1>
            <h1>{el.number}</h1>
            <h1>{el.email}</h1>
            <h1>{el.phone}</h1>
            <div className="main--table__btn">
              <a onClick={() => dataDel(el._id)}>delete</a>
              <NavLink to={`/update/${el._id}`}>edit</NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Main;
