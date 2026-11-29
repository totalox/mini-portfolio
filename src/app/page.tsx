"use client";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Howl } from "howler";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import confetti from "@hiseb/confetti";

export default function Home() {
  const { contextSafe } = useGSAP();
  const buttonRef = useRef(null);
  const containerAnim = useRef(null);

  const butao = contextSafe(() => {
    gsap.to(buttonRef.current, {
      rotation: "+=360",
      scale: 1,
      duration: 1,
      overwrite: "auto",
    });
  });

  const [counter, setCounter] = useState(0);

  function sumEffect() {
    if (counter > 10) {
      confetti({ count: 1000 });
      setCounter(9);
    } else {
      console.log(counter);
      setCounter(counter + 1);
    }
  }

  const animSoundPa = () => {
    const sound = new Howl({
      src: ["/sounds/pa.mp3"],
    });
    sound.play();
    butao();
  };

  const animSoundPo = () => {
    const sound = new Howl({
      src: ["/sounds/po.mp3"],
    });
    sound.play();
    butao();
  };

  const animSoundPu = () => {
    const sound = new Howl({
      src: ["/sounds/pupu.mp3"],
    });
    sound.play();
    butao();
  };

  useEffect(() => {
    gsap.to(containerAnim.current, {
      opacity: 1,
      scale: 1.75,
      duration: 1,
    });
  }, []);

  function handledClick() {
    animSoundPa();
    sumEffect();
  }

  return (
    <>
      <main className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div ref={containerAnim} style={{ opacity: 0 }}>
          <div
            style={{
              display: "flex",
              justifySelf: "center",
              margin: 5,
            }}
          ></div>
          <div className="hero-content">
            <h1
              className="wordmark"
              style={{
                margin: 0,
                marginBottom: 16,
              }}
            >
              Paulo Leal Muller
            </h1>

            <div className="cta-row">
              <a
                href="https://github.com/totalox"
                target="_blank"
                className="cta-outline"
                onClick={animSoundPu}
              >
                <FaGithub />
                Github
              </a>
              <a
                href="https://www.linkedin.com/in/totalo/"
                target="_blank"
                className="cta-outline3"
                ref={buttonRef}
                onClick={animSoundPo}
              >
                <FaLinkedin />
                Linkedin
              </a>
              <button
                className="cta-outline2"
                ref={buttonRef}
                onClick={handledClick}
              >
                Click
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
