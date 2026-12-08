import { Link } from "react-router-dom";
import { Btn } from "../motion/kit";

export default function NotFound() {
  return (
    <section className="nf is-dark">
      <div className="nf__panel" aria-hidden>
        <span>▲</span>
        <b>404</b>
      </div>
      <h1 className="h2">
        This floor <em>isn't built yet.</em>
      </h1>
      <Link to="/" className="btn is-lime">
        <Btn>Back to the lobby</Btn>
      </Link>
    </section>
  );
}
