// The API gives Celsius. Convert to Fahrenheit when the user picks "F".
export function formatTemp(celsius, unit) {
  const value = unit === "C" ? celsius : (celsius * 9) / 5 + 32;
  return `${Math.round(value)}°${unit}`;
}
