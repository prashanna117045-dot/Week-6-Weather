import cities from "../data/cities";

// Controlled dropdown: the parent owns the value, this just displays it.
function CitySelect({ value, onChange }) {
  return (
    <div className="field-inline">
      <label htmlFor="city">City:</label>
      <select id="city" value={value} onChange={(e) => onChange(e.target.value)}>
        {Object.keys(cities).map((name) => (
          <option key={name} value={name}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelect;
