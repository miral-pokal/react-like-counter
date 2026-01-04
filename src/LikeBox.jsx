function LikeBox(props) {    //App je moklyu te props ni jgya e gme te lkhi ski te ek variable name che 
  return (
    <div style={{ border: "1px solid gray", padding: "15px", margin: "15px" }}>
      <h2>{props.title}</h2>
      <p>Likes: {props.count}</p>

      <button onClick={props.like}>Like ❤️</button>
    </div>
  );  
}

export default LikeBox;
