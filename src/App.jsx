import { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState(null);

  const isPrime = (num) => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
      if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
  };

  const checkPrime = () => {
    const n = parseInt(number, 10);
    if (isNaN(n)) {
      setResult("❌ Please enter a valid number");
    } else {
      setResult(isPrime(n) ? `✅ ${n} is a Prime Number` : `❌ ${n} is Not a Prime Number`);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "20px", fontSize: "clamp(24px, 5vw, 36px)" }}>
        🔢 Prime Number Checker
      </h1>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter a number"
        style={{
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          outline: "none",
          fontSize: "16px",
          marginBottom: "15px",
          width: "100%",
          maxWidth: "320px",
          textAlign: "center",
        }}
      />

      <button
        onClick={checkPrime}
        style={{
          padding: "12px 20px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#ff9800",
          color: "white",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "20px",
          width: "100%",
          maxWidth: "200px",
          transition: "transform 0.2s",
        }}
        onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        Check
      </button>

      {result && (
        <div
          style={{
            fontSize: "clamp(16px, 4vw, 20px)",
            fontWeight: "bold",
            padding: "12px 20px",
            borderRadius: "8px",
            backgroundColor: "rgba(0,0,0,0.3)",
            width: "100%",
            maxWidth: "320px",
          }}
        >
          {result}
        </div>
      )}
    </div>
  );
}

export default App;

