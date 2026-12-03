export function Kicker({ text }: { text: string }) {
  const [index, ...rest] = text.split(" / ");
  const label = rest.join(" / ");

  return (
    <p className="kicker">
      <span className="kicker-index">{index}</span>
      <span className="kicker-sep" aria-hidden="true">
        /
      </span>
      {label}
    </p>
  );
}
