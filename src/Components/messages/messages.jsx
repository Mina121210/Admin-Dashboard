import "./Messages.scss";

const messages = [
  {
    id: 1,
    name: "Ahmed Mohamed",
    email: "ahmed@gmail.com",
    phone: "01012345678",
    subject: "Property Inquiry",
    message:
      "Hello, I’m interested in the modern villa in New Cairo. Can you send me more details...",
    date: "Sep 19, 2026",
    time: "10:24 AM",
  },
  {
    id: 2,
    name: "Sarah Ali",
    email: "sarah@gmail.com",
    phone: "01123456789",
    subject: "Apartment Inquiry",
    message:
      "Can you send me more details about the apartment in Maadi and the available...",
    date: "Sep 19, 2026",
    time: "09:17 AM",
  },
  {
    id: 3,
    name: "Mohamed Hassan",
    email: "mohamed@gmail.com",
    phone: "01234567890",
    subject: "General Inquiry",
    message:
      "Thanks for your response. I would like to know more about your available properties.",
    date: "Sep 18, 2026",
    time: "04:35 PM",
  },
  {
    id: 4,
    name: "Nour El Nagar",
    email: "nour@gmail.com",
    phone: "01098765432",
    subject: "Property Inquiry",
    message:
      "Is the apartment still available? I would also like to schedule a visit.",
    date: "Sep 18, 2026",
    time: "01:20 PM",
  },
  {
    id: 5,
    name: "Omar Ahmed",
    email: "omar@gmail.com",
    phone: "01198765432",
    subject: "Contact",
    message: "I need some information about your real estate services.",
    date: "Sep 17, 2026",
    time: "11:10 AM",
  },
  {
    id: 6,
    name: "Laila Mostafa",
    email: "laila@gmail.com",
    phone: "01011222344",
    subject: "Property Inquiry",
    message: "Do you have any villas available in October?",
    date: "Sep 16, 2026",
    time: "03:42 PM",
  },
  {
    id: 7,
    name: "Karim Salem",
    email: "kareem@gmail.com",
    phone: "012223334455",
    subject: "General Inquiry",
    message: "I would like to know more about your services and prices.",
    date: "Sep 15, 2026",
    time: "12:10 PM",
  },
];

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m14 6-6 6 6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m10 6 6 6-6 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

function Messages() {
  return (
    <section className="messages-page">
      <div className="messages-card">
        <div className="messages-header">
          <div className="messages-title">
            <h1>All Messages</h1>
            <span className="messages-count">48 messages</span>
          </div>
        </div>

        <div className="messages-table-wrapper">
          <table className="messages-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.id}>
                  <td>
                    <span className="message-name">{message.name}</span>
                  </td>
                  <td>
                    <span className="message-email">{message.email}</span>
                  </td>
                  <td>
                    <span className="message-phone">{message.phone}</span>
                  </td>
                  <td>
                    <span className="message-subject">{message.subject}</span>
                  </td>
                  <td>
                    <span className="message-text">{message.message}</span>
                  </td>
                  <td>
                    <div className="message-date">
                      <span>{message.date}</span>
                      <span>{message.time}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="messages-mobile-list">
          {messages.map((message) => (
            <article className="message-mobile-card" key={message.id}>
              <div className="message-mobile-user">
                <h3>{message.name}</h3>
                <span>{message.email}</span>
                <span>{message.phone}</span>
              </div>
              <div className="message-mobile-content">
                <h3>{message.subject}</h3>
                <p>{message.message}</p>
              </div>
              <div className="message-mobile-date">
                <span>{message.date}</span>
                <span>{message.time}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="messages-pagination">
          <button
            type="button"
            className="pagination-arrow"
            aria-label="Previous page"
          >
            <ArrowLeft />
          </button>

          <button type="button" className="pagination-number active">
            1
          </button>
          <button type="button" className="pagination-number">
            2
          </button>
          <button type="button" className="pagination-number">
            3
          </button>

          <button
            type="button"
            className="pagination-arrow"
            aria-label="Next page"
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Messages;