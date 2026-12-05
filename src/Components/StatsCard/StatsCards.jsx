
import "./StatsCards.scss";

const cards = [
  {
    title: "Total Properties",
    value: "12",
    change: "+2 this week",
    type: "properties",
    icon: "⌂",
  },
  {
    title: "Total Inquiries",
    value: "8",
    change: "+3 this week",
    type: "inquiries",
    icon: "✉",
  },
  {
    title: "Total Contacts",
    value: "15",
    change: "+5 this week",
    type: "contacts",
    icon: "♟",
  },
  {
    title: "Website Pages",
    value: "5",
    change: "All pages are active",
    type: "pages",
    icon: "▤",
  },
];

function StatsCards() {
  return (
    <section className="stats-grid">
      {cards.map(function (card) {
        return (
          <article
            className={"stat-card " + card.type}
            key={card.title}
          >
            <div className="stat-top">
              <div className="stat-icon">{card.icon}</div>

              <div className="stat-content">
                <h3>{card.title}</h3>
                <strong>{card.value}</strong>

                <div className="stat-change">
                  <span>↑</span>
                  {card.change}
                </div>
              </div>

              <button className="stat-arrow" type="button">
                ›
              </button>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatsCards;