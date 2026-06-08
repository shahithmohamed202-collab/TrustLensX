import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { getTravelData } from "../data/travelData";

export default function TravelProgress() {

  const data = getTravelData();

  const statesProgress = Math.min(
    100,
    Math.floor(
      ((data.statesVisited?.length || 0) / 28) * 100
    )
  );

  const bucketProgress = Math.min(
    100,
    Math.floor(
      ((data.citiesVisited?.length || 0) / 20) * 100
    )
  );

  const explorerProgress = Math.min(
    100,
    Math.floor((data.xp || 0) / 100)
  );

  return (
    <section className="travel-progress">

      <h2 className="section-title">
        🌍 Travel Progress
      </h2>

      <div className="progress-grid">

        <div className="progress-card">
          <CircularProgressbar
            value={statesProgress}
            text={`${statesProgress}%`}
          />
          <h3>India States Goal</h3>
        </div>

        <div className="progress-card">
          <CircularProgressbar
            value={bucketProgress}
            text={`${bucketProgress}%`}
          />
          <h3>Bucket List</h3>
        </div>

        <div className="progress-card">
          <CircularProgressbar
            value={explorerProgress}
            text={`${explorerProgress}%`}
          />
          <h3>Explorer XP</h3>
        </div>

      </div>

    </section>
  );
}