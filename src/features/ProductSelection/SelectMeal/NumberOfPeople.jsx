function NumberOfPeople({ numberOfPeople, setNumberOfPeople }) {
  return (
    <div className="input-container venue_selection">
      <label htmlFor="numberOfPeople">
        <h3>Number of People:</h3>
      </label>
      <input
        type="number"
        className="input_box5"
        id="numberOfPeople"
        value={numberOfPeople}
        onChange={(e) => {
          const value = parseInt(e.target.value);

          if (isNaN(value) || value < 1) {
            setNumberOfPeople(1);
          } else {
            setNumberOfPeople(value);
          }
        }}
        min="1"
      />
    </div>
  );
}

export default NumberOfPeople;
