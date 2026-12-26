import "./avatar-fan.css";

/** A tight stack of avatars that fans out like a hand of cards on hover or tap. */
export default function AvatarFan({ people, label }) {
  return (
    <ul className="avatar-fan" aria-label={label} style={{ "--last": people.length - 1 }}>
      {people.map((person, i) => (
        <li key={person.id} tabIndex={0} style={{ "--i": i, "--d": i - (people.length - 1) / 2 }}>
          <img src={person.image} alt="" loading="lazy" />
          <span className="avatar-fan-name">
            <strong>{person.name}</strong>
            {person.role}
          </span>
        </li>
      ))}
    </ul>
  );
}
