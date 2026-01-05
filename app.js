/*
<div id = "parent">
    <div id = "child">
    <h1> This is h1 tag </h1>
    <h2> This is h2 tag </h2>
     </div>  
</div>
*/

const heading =  React.createElement("div",{id : "parent"},
                 React.createElement("div",{id : "child"},
                [React.createElement("h1",{},"This is h1 tag inside 2 div tags nested !"),
                React.createElement("h2",{},"This is h2 tag")]
                ));
const root =  ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);