import "./App.css";
import { useState } from "react";

function App() {
  const [message, setMessage] = useState('Greeting Message');
  const [input, setInput] = useState('')

  const updateMessage = () => {
    setMessage(input)
  }

  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" onChange={(e) => setInput(e.target.value)}/>
      </div>

      <div className="buttons" onClick={updateMessage}>
        <button>Update text</button>
      </div>
    </div>
  );
}

export default App;
