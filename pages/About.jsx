const stack = [
  ["React + Vite", "Component-based UI and a fast development server"],
  ["React Router", "Client-side navigation between Home, About and Contact"],
  ["Open-Meteo API", "Free REST API for live weather, no API key required"],
  ["Custom hooks", "useWeather (data fetching) and useLocalStorage (saved settings)"],
  ["Context API", "Shares the unit and theme settings across all pages"],
  ["Local Storage", "Remembers unit, theme and the last selected city"],
];

function About() {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>This app shows live weather and a 5-day forecast. It was built with:</p>

      <ul className="stack-list">
        {stack.map(([name, description]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default About;
