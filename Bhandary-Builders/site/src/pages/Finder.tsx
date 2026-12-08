import { KeyBoard } from "../sections/KeyBoard";

export default function FinderPage() {
  return (
    <>
      <section className="pgh is-dark">
        <div className="container">
          <span className="tag">
            <i>¶</i> Find your floor
          </span>
          <h1 className="h1">
            Every home is a key. <em>Yours light up.</em>
          </h1>
        </div>
      </section>
      <section className="sec fds is-sand">
        <div className="container">
          <KeyBoard standalone />
        </div>
      </section>
    </>
  );
}
