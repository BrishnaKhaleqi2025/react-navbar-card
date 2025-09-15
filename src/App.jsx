import React from "react";
import Navbar from "./components/Navbar";
import Card from "./components/Card";

export default function App() {
  // Our data array
  const cardData = [
    {
      id: 1,
      title: "React Basics",
      text: "Learn about components, props, and state.",
      imageUrl: "https://opensource.fb.com/img/projects/react.jpg",
    },
    {
      id: 2,
      title: "React Router",
      text: "Understand navigation in React apps.",
      imageUrl: "https://opensource.fb.com/img/projects/react.jpg",
    },
    {
      id: 3,
      title: "React Hooks",
      text: "Discover useState, useEffect, and custom hooks.",
      imageUrl: "https://opensource.fb.com/img/projects/react.jpg",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="p-6 flex flex-wrap gap-6 justify-center">
        {cardData.map(({ id, title, text, imageUrl }) => (
          <Card key={id} title={title} text={text} imageUrl={imageUrl} />
        ))}
      </div>
    </>
  );
}
