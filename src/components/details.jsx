import Card from "./card";

export default function Details() {
  return (
    <div className="details">
      <Card>
        <h2>Program Details</h2>
        <div className="inner-card-cont">
          <div className="layer-1">
            <InnerCard>
              <h3>Program duration</h3>
              <p>3 Days</p>
            </InnerCard>
            <InnerCard>
              <h3>MODE</h3>
              <p>Physical & Online</p>
              <span>Live Tutor + Practical Sessions</span>
            </InnerCard>
          </div>
          <InnerCard>
            <h3 className="series-1">What you'll learn</h3>
            <ul className="list">
              <li>Web design basics (HTML, CSS, responsive layouts)</li>
              <li>Practical UI layout creation</li>
              <li>Using AI tools for design ideas and productivity</li>
              <li>Integrating AI into real web design workflows</li>
            </ul>
          </InnerCard>
        </div>
      </Card>
    </div>
  );
}

function InnerCard({ children }) {
  return <div className="inner-card">{children}</div>;
}
