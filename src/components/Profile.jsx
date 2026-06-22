import React from "react";
import "./Profile.css";

const Profile = () => {
  const user1 = {
    name: "Mulampaka Nagu",
    age: 26,
    country: "India",
  };

  const user2 = {
    name: "Sella Hemanth Kumar",
    age: 26,
    country: "India",
  };

  const user3 = {
    name: "Shiva Kumar",
    age: 32,
    country: "India",
  };
  return (
    <div>
      <div className="card">
        <h3>Name: {user1.name}</h3>
        <p>Age: {user1.age}</p>
        <p>Country: {user1.country}</p>
      </div>

      <div className="card">
        <h3>Name: {user2.name}</h3>
        <p>Age: {user2.age}</p>
        <p>Country: {user2.country}</p>
      </div>

      <div className="card">
        <h3>Name: {user3.name}</h3>
        <p>Age: {user3.age}</p>
        <p>Country: {user3.country}</p>
      </div>
    </div>
  );
};

export default Profile;
