import { data } from "../restApi.json";

const Team = () => {
  return (
    <section className="team" id="team">
      <div className="team-container" data-reveal>
        <div className="team-heading">
          <p className="eyebrow">THE HANDS BEHIND THE FLAVOUR</p>
          <h2 className="heading">Meet our <em>chefs.</em></h2>
        </div>
        <div className="team-grid">
          {data[0].team.map((element) => (
            <article className="team-card" key={element.id}>
              <div className="team-photo">
                <img src={element.image} alt={element.name} loading="lazy" />
              </div>
              <h3>{element.name}</h3>
              <p>{element.designation}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
