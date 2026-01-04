// import { useState } from "react";  //react library mathi usestate import kre

// function App() {
//   const [count, setCount] = useState(0);  //count =current value, setCount =value chnage krva

//   return (
//     <div style={{ textAlign: "center", marginTop: "10px" }}>
//       <h2>Count Program</h2>

//       <h2>{count}</h2>    

//       <button onClick={() => setCount(count + 1)}>+</button>
//       <button onClick={() => setCount(count - 1)}>-</button>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import LikeBox from "./LikeBox";
import "./App.css";

function App() {
  const [likes, setLikes] = useState(0);

  const increaseLike = () => {
    setLikes(likes + 1);
  };

// jsx return kre niche no code
  return (
    <div className="app">
      <h1>Component + Props + State Project</h1>

      <LikeBox
        title="My First Post" //simple text
        count={likes}         //state mokli
        like={increaseLike}   //function moklyu app kahe LikeBox aa data le ne use kr
      />
    </div>
  );
}

export default App;

