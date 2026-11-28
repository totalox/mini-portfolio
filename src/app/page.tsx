"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Howl } from "howler";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import ProfileImage from "@/../public/me.png";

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
          >
            <Image
              src={ProfileImage}
              width={200}
              alt="Picture of the author"
              style={{ userSelect: "none", WebkitUserSelect: "none" }}
              draggable={false}
            />
          </div>
          <div className="hero-content">
            <h1 className="wordmark" style={{ margin: 0 }}>
              Paulo Leal Muller
            </h1>
            <h6
              style={{ marginTop: -4, marginBottom: 16, letterSpacing: 10 }}
              className="jobMark"
            >
              Software Engineer
            </h6>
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
                onClick={animSoundPa}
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
