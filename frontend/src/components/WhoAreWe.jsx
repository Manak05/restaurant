import { data } from "../restApi.json";

const WhoAreWe = () => {
  return (
    <section className="who_are_we" id="who_are_we">
      <div className="stats-container" data-reveal>
        <div className="stats-intro">
          <p className="eyebrow">THE EXPERIENCE</p>
          <h2 className="heading">Made with care.<br /><em>Remembered together.</em></h2>
        </div>
        <div className="stats-photo">
          <img src="/whoweare.png" alt="A chef finishing a dish in the kitchen" loading="lazy" />
          <span className="stats-photo-ring" />
        </div>
        <div className="stats-list">
          {data[0].who_we_are.map((element) => (
            <div className="stat" key={element.id}>
              <strong>{element.number}</strong>
              <span>{element.title}</span>
            </div>
          ))}
          <p className="stats-note">Gather close. Stay a while.</p>
        </div>
      </div>
    </section>
  );
};

export default WhoAreWe;