export default function UserInput({ investment, onChangeInvestment }) {
  function handleChange(key, event) {
    onChangeInvestment(key, +event.target.value);
  }

  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label>INITIAL INVESTMENT</label>
          <input
            type="number"
            required
            value={investment.initialInvestment}
            onChange={(e) => handleChange("initialInvestment", e)}
          />
        </p>

        <p>
          <label>ANNUAL INVESTMENT</label>
          <input
            type="number"
            required
            value={investment.annualInvestment}
            onChange={(e) => handleChange("annualInvestment", e)}
          />
        </p>
      </div>

      <div className="input-group">
        <p>
          <label>EXPECTED RETURN</label>
          <input
            type="number"
            required
            value={investment.expectedReturn}
            onChange={(e) => handleChange("expectedReturn", e)}
          />
        </p>

        <p>
          <label>DURATION</label>
          <input
            type="number"
            required
            value={investment.duration}
            onChange={(e) => handleChange("duration", e)}
          />
        </p>
      </div>
    </section>
  );
}
