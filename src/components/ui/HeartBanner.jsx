import LiquidHeart from "./LiquidHeart.jsx";

/** A large heart a visitor can tap. */
export default function HeartBanner({ id, title, text }) {
  return (
    <div className="lh-banner">
      <h2>{title}</h2>
      <LiquidHeart big id={id} label={title} />
      <p>{text}</p>
    </div>
  );
}
