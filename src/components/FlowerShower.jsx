const petals = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  delay: `${(index % 12) * 0.45}s`,
  duration: `${7 + (index % 7) * 0.8}s`,
  size: `${9 + (index % 5) * 3}px`,
  drift: `${index % 2 === 0 ? 34 : -34}px`,
}));

export default function FlowerShower() {
  return (
    <div className="flower-shower" aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="flower-shower__petal"
          key={petal.id}
          style={{
            "--petal-left": petal.left,
            "--petal-delay": petal.delay,
            "--petal-duration": petal.duration,
            "--petal-size": petal.size,
            "--petal-drift": petal.drift,
          }}
        />
      ))}
    </div>
  );
}
