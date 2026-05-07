import React, { Component, useState, useEffect } from "react";

// ============================================================
// CONCEPT 1: PROPS
// Props are read-only inputs passed from parent to child.
// They make components reusable with different data.
// ============================================================

function Greeting(props) {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>👤 Props Example</h3>
      <p style={styles.cardText}>
        Hello, <strong>{props.name}</strong>!
      </p>
      <p style={styles.cardText}>
        College: <strong>{props.college}</strong>
      </p>
      <p style={styles.note}>
        ℹ️ <em>name</em> and <em>college</em> are passed as props from the
        parent component. Props are <strong>read-only</strong> and flow
        one-way (parent → child).
      </p>
    </div>
  );
}

// ============================================================
// CONCEPT 2: STATE (Class Component)
// State is mutable data local to a component.
// Updating state triggers a re-render.
// ============================================================

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 }; // initial state
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>🔄 State Example (Class Component)</h3>
        <p style={styles.cardText}>
          Count: <strong style={styles.highlight}>{this.state.count}</strong>
        </p>
        <div style={styles.btnRow}>
          <button style={styles.btn} onClick={this.decrement}>
            − Decrement
          </button>
          <button style={styles.btn} onClick={this.increment}>
            + Increment
          </button>
        </div>
        <p style={styles.note}>
          ℹ️ <em>count</em> is stored in <strong>this.state</strong>. Calling{" "}
          <strong>setState()</strong> updates it and triggers a re-render.
        </p>
      </div>
    );
  }
}

// ============================================================
// CONCEPT 3: useState HOOK
// useState lets functional components manage state.
// Returns [currentValue, setterFunction].
// ============================================================

function LikeButton() {
  const [likes, setLikes] = useState(0); // initial value = 0

  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>❤️ useState Hook Example</h3>
      <p style={styles.cardText}>
        Likes: <strong style={styles.highlight}>{likes}</strong>
      </p>
      <button style={styles.btn} onClick={() => setLikes(likes + 1)}>
        👍 Like this Post
      </button>
      <button
        style={{ ...styles.btn, marginLeft: "10px" }}
        onClick={() => setLikes(0)}
      >
        Reset
      </button>
      <p style={styles.note}>
        ℹ️ <strong>useState(0)</strong> initializes likes to 0. Clicking the
        button calls <strong>setLikes(likes + 1)</strong>, updating state and
        re-rendering automatically.
      </p>
    </div>
  );
}

// ============================================================
// CONCEPT 4: useEffect HOOK
// useEffect runs side effects after render.
// Use for API calls, timers, DOM updates, etc.
// ============================================================

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Runs once when component mounts (empty dependency array [])
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, []); // [] means run only once on mount

  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>🌐 useEffect Hook Example</h3>
      {loading ? (
        <p style={styles.cardText}>⏳ Fetching user from API...</p>
      ) : (
        <>
          <p style={styles.cardText}>
            Name: <strong>{user.name}</strong>
          </p>
          <p style={styles.cardText}>
            Email: <strong>{user.email}</strong>
          </p>
          <p style={styles.cardText}>
            City: <strong>{user.address.city}</strong>
          </p>
        </>
      )}
      <p style={styles.note}>
        ℹ️ <strong>useEffect</strong> fetches data from an API after the
        component mounts. The empty array <strong>[]</strong> ensures it runs
        only once. State is updated with the fetched data, triggering a
        re-render.
      </p>
    </div>
  );
}

// ============================================================
// APP — Main component combining all concepts
// ============================================================

export default function App() {
  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.headerTitle}>⚛️ React Core Concepts</h1>
        <p style={styles.headerSub}>
          Front End Development-II | Assessment 4 | Geeta University
        </p>
        <p style={styles.headerSub}>
          Demonstrating: <strong>Props · State · useState · useEffect</strong>
        </p>
      </header>

      <main style={styles.main}>
        {/* Props Example */}
        <Greeting name="Aryan" college="Geeta University" />

        {/* State Example */}
        <Counter />

        {/* useState Example */}
        <LikeButton />

        {/* useEffect Example */}
        <UserProfile />
      </main>

      <footer style={styles.footer}>
        <p>Made with ❤️ using React | Geeta University — Front End Dev II</p>
      </footer>
    </div>
  );
}

// ============================================================
// STYLES
// ============================================================

const styles = {
  page: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
    padding: "0 0 40px 0",
  },
  header: {
    background: "linear-gradient(135deg, #1a5276, #117a65)",
    color: "#fff",
    padding: "36px 24px",
    textAlign: "center",
    marginBottom: "32px",
  },
  headerTitle: {
    fontSize: "2rem",
    margin: "0 0 8px 0",
    letterSpacing: "1px",
  },
  headerSub: {
    fontSize: "1rem",
    margin: "4px 0",
    opacity: 0.88,
  },
  main: {
    maxWidth: "720px",
    margin: "0 auto",
    padding: "0 16px",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "12px",
    padding: "24px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    borderLeft: "5px solid #117a65",
  },
  cardTitle: {
    fontSize: "1.15rem",
    color: "#1a5276",
    marginTop: 0,
    marginBottom: "12px",
  },
  cardText: {
    fontSize: "1rem",
    color: "#2c3e50",
    margin: "6px 0",
  },
  highlight: {
    color: "#117a65",
    fontSize: "1.2rem",
  },
  note: {
    marginTop: "16px",
    padding: "10px 14px",
    background: "#eaf4fc",
    borderLeft: "4px solid #2980b9",
    borderRadius: "6px",
    fontSize: "0.88rem",
    color: "#1a5276",
    lineHeight: "1.6",
  },
  btnRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  btn: {
    padding: "9px 20px",
    background: "#117a65",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "0.95rem",
    cursor: "pointer",
    marginTop: "8px",
  },
  footer: {
    textAlign: "center",
    marginTop: "40px",
    color: "#7f8c8d",
    fontSize: "0.85rem",
  },
};