import React from "react";
import { createRoot } from "react-dom/client";

const name = "Angela";
const luckyNumber = 6;
const root = createRoot(document.getElementById("root"));
root.render(
	<>
		<h1>Hello {name}</h1>
		<p>Welcome to React!</p>
        <p>Your lucky number is {luckyNumber}</p>
	</>
);

// If you're running this locally in VS Code use the commands:
// npm install
// to install the node modules and
// npm run dev
// to launch your react project in your browser

