import React from "react";

export default function Card({ title, text, imageUrl }) {
  return (
    <div className="border rounded-lg shadow-md p-4 max-w-xs">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-40 object-cover rounded-md mb-4"
      />
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-700">{text}</p>
    </div>
  );
}
