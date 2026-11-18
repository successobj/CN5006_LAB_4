import { useEffect, useState } from "react";
import "./App.css";

import Love from "./Love.png";
import Sad from "./sad.png";
import Like from "./like.png";

function EmojiCounter() {
  const [count, setCount] = useState(0);
  const [emojiType, setEmojiType] = useState("Love");
  const [emojiPic, setEmojiPic] = useState(Love);

  useEffect(() => {
    if (emojiType === "Love") {
      setEmojiPic(Love);
    } else if (emojiType === "Like") {
      setEmojiPic(Like);
    } else {
      setEmojiPic(Sad);
    }
  }, [emojiType]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="App-header">
      <h1>Emoji Counter</h1>

      <select
        value={emojiType}
        onChange={(event) => setEmojiType(event.target.value)}
      >
        <option value="Love">Love</option>
        <option value="Like">Like</option>
        <option value="Sad">Sad</option>
      </select>

      <br /><br />

      <img
        src={emojiPic}
        alt={emojiType}
        width="100"
        height="100"
      />

      <h2>Count: {count}</h2>

      <button type="button" onClick={handleClick}>
        Click Me ({count})
      </button>
    </div>
  );
}

export default EmojiCounter;