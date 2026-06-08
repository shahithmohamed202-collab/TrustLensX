export default function Leaderboard() {

  const riders = [
    { name: "Alex", km: 50000 },
    { name: "Shahith", km: 25420 },
    { name: "David", km: 21000 }
  ];

  return (
    <section>
      <h2>🏆 Global Rider Ranking</h2>

      {riders.map((rider,index)=>(
        <div className="glass-card" key={index}>
          #{index+1} {rider.name}
          <br />
          {rider.km} KM
        </div>
      ))}
    </section>
  );
}