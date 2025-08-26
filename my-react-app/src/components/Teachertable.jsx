import React from "react";

export default function Teachertable({id, name, gender, subject}) {
    return (
        <tr>
            <td className="p-[10px] border-2 border-solid border-black">{id}</td>
            <td className="p-[10px] border-2 border-solid border-black">{name}</td>
            <td className="p-[10px] border-2 border-solid border-black">{gender}</td>
            <td className="p-[10px] border-2 border-solid border-black">{subject}</td>
        </tr>
    )
}