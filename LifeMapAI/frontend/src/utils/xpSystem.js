import { useEffect, useState } from "react";
import {
  getTravelData
} from "../utils/travelStorage";

import {
  getRank
} from "../utils/xpSystem";

export default function XPSystem() {

  const [xp,setXP] =
    useState(0);

  const [rank,setRank] =
    useState("");

  useEffect(() => {

    const data =
      getTravelData();

    setXP(data.xp);

    setRank(
      getRank(data.xp)
    );

  },[]);

  return (

    <section
      id="xp"
      className="glass-section"
    >

      <h2>
        🏆 Travel XP
      </h2>

      <div className="glass-card">

        <h1>
          {xp} XP
        </h1>

        <h3>
          {rank}
        </h3>

      </div>

    </section>
  );
}