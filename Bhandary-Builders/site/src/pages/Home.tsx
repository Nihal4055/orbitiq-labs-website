import { Hero } from "../sections/Hero";
import { Promise } from "../sections/Promise";
import { Spiral } from "../sections/Spiral";
import { Journey } from "../sections/Journey";
import { City } from "../sections/City";
import { LightStudy } from "../sections/LightStudy";
import { KeyBoard } from "../sections/KeyBoard";
import { Crowd } from "../sections/Crowd";
import { Wall } from "../sections/Wall";
import { Brochures } from "../sections/Brochures";
import { LivePulse } from "../sections/LivePulse";
import { TICKER } from "../data/insights";

export function Home() {
  return (
    <>
      <Hero />
      <Promise />
      <Spiral />
      <div className="ticker">
        <div className="ticker__track">
          {[...TICKER, ...TICKER].map((line, i) => (
            <span key={i} className="ticker__item">
              {line}
            </span>
          ))}
        </div>
      </div>
      <Journey />
      <City />
      <LivePulse />
      <LightStudy />
      <section className="sec fds is-sand" id="find" data-arjun="Want me to explain the EMI in plain words? Tap me.">
        <div className="container">
          <div className="fds__head">
            <span className="tag">
              <i>vi.</i> Find your floor
            </span>
            <h2 className="h2">
              Every home is a key. <em>Yours light up.</em>
            </h2>
          </div>
          <KeyBoard />
        </div>
      </section>
      <Crowd />
      <Wall />
      <Brochures />
    </>
  );
}
