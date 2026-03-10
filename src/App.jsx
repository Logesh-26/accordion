import React from "react";
import Accordion from "./Accordion";
const App = () => {
  const items = [
    {
      title: "JavaScript Basics",
      content: "Learn Variables, functions, and loops in JavaScript",
    },
    {
      title: "React.js Overview",
      content: "Understand components, state, and props in React."
    },
    {
      title: "Node.js",
      content: "Basics of server-side development with node.js"
    },
    {
      title: "Full-Stack Development",
      content: "Build Full-stack apps with React and node.js"
    },
  ];
  return (
    <div className="app-center-wrapper">
       <Accordion items={items} />
    </div>
  )
}
export default App