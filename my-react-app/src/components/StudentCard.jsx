import React from "react";

export default function StudentCard({ name, age, favSub, pic }) {
  return (
    <div className="border-2 border-solid border-black p-[5px] m-[5px] w-[200px] rounded-sm flex flex-col gap-3 justify-center ">
      <img src={pic} alt={name} className="w-24 h-24 rounded-full p-[3px] mx-auto" />
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      <p>Fav. Subject: {favSub}</p>
    </div>
  );
}
