import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "Software developer with a passion for React.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Frontend Developer",
      },
      shows: false,
      timer: 0
    };
  }

  componentDidMount() {
    // Start timer to track seconds since component mounted
    this.interval = setInterval(() => {
      this.setState((prevState) => ({ timer: prevState.timer + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval); // Clean up interval
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { person, shows, timer } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Class-Based Component Example</h1>
        <button 
          onClick={this.toggleShow} 
          style={{ padding: "10px 20px", margin: "20px", cursor: "pointer" }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div className="profile" style={{ marginTop: "20px" }}>
            <img 
              src={person.imgSrc} 
              alt={person.fullName} 
              style={{ width: "150px", borderRadius: "50%" }}
            />
            <h2>{person.fullName}</h2>
            <p><strong>Profession:</strong> {person.profession}</p>
            <p>{person.bio}</p>
          </div>
        )}

        <p style={{ marginTop: "30px" }}>
          Time since component mounted: {timer} second{timer !== 1 ? "s" : ""}
        </p>
      </div>
    );
  }
}

export default App;
