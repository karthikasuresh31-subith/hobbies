import React from "react";
import "./App.css";

function App() {
  const name = "Alex";
  const age = 20;
  const isStudent = true;

  const favoriteHobbies = ["Reading", "Hiking", "Coding"];
  const headingcolor = "blue";

  const hobbyListForLoop = [];
  for (let i=0; i < favoriteHobbies.length; i++) {
    hobbyListForLoop.push(
      <li key={i}>{favoriteHobbies[i]}</li>
    );
  }

    const showEnthusiasm = () => {
    document.getElementById("message").innerText =
      "Hello from React! I love my hobbies!";
    document.getElementById("mainHeading").style.backgroundColor = headingcolor;
  };
 
  return (
    <div className="container mt-4">
      <h1 id="mainHeading" className="text-center p-3">
        My Personal Profile
      </h1>

  
      <div className="card mx-auto mb-4" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">Personal Information</h5>
          <p className="card-text">Name: {name}</p>
          <p className="card-text">Age: {age}</p>
          <p className="card-text">Student: {isStudent.toString()}</p>
        </div>
      </div>

      
      <div className="row">
        <div className="col-md-6">
          <h4>Hobbies (Using for loop)</h4>
          <ul>{hobbyListForLoop}</ul>
        </div>

        <div className="col-md-6">
          <h4>Hobbies (Using map())</h4>
          <ul>
            {favoriteHobbies.map((hobby, index) => (
              <li key={index}>{hobby}</li>
            ))}
          </ul>
        </div>
      </div>

      
      <div className="text-center mt-4">
        <button className="btn btn-primary" onClick={showEnthusiasm}>
          Show Enthusiasm
        </button>
        <p id="message" className="mt-3">
          Click the button to see my enthusiasm!
        </p>
      </div>
    </div>
  );
}

export default App;