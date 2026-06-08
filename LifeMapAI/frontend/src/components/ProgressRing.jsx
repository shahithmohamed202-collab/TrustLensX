import {
CircularProgressbar
}
from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

export default function ProgressRing() {
  return (
    <div style={{width:"220px"}}>
      <CircularProgressbar
        value={67}
        text={"67%"}
      />
    </div>
  );
}