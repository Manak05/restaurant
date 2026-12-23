import { data } from "../restApi.json";

const Qualities = () => {
  return (
    <section className="qualities" id="qualities" aria-label="Our philosophy">
      <div className="qualities-container" data-reveal>
        {data[0].ourQualities.map((element, index) => (
          <article className="quality-card" key={element.id}>
            <span className="quality-number">0{index + 1}</span>
            <img src={element.image} alt="" aria-hidden="true" />
            <h3 className="title">{element.title}</h3>
            <p className="description">{element.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Qualities;
