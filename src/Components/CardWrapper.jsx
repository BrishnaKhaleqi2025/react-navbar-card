import React from "react";

const CardWrapper = ({ title, children }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
      {title && (
        <h2 className="text-lg font-semibold mb-4 text-gray-800">{title}</h2>
      )}
      <div>{children}</div>
    </div>
  );
};

export default CardWrapper;
