import { Link } from "react-router-dom";
import ProfilePicture from "../assets/profile.png";
import { Contact } from "./Contact";
import { Experience, SectionHeading } from "./Experience";

const SELECTED_PHOTOS = [
  { src: "../images/photography/film/3.jpeg", caption: "williamsburg, nyc" },
  { src: "../images/photography/film/4.png", caption: "valletta, malta" },
  { src: "../images/photography/film/9.jpeg", caption: "manhattan, nyc" },
];

export const Home = (): JSX.Element => (
  <main className="max-w-3xl mx-auto px-6 pb-24">
    <section className="pt-12 pb-20 grid sm:grid-cols-[1fr_11rem] gap-10 items-start">
      <div className="text-xl leading-relaxed">
        <p className="m-0">
          i'm alexa. i'm a member of technical staff at{" "}
          <a
            href="https://edisonscientific.com/"
            target="_blank"
            rel="noreferrer"
          >
            edison scientific
          </a>
          , building the AI platform for scientific R&amp;D.
        </p>
        <p className="m-0 mt-5">
          i studied{" "}
          <a
            href="https://symsys.stanford.edu/"
            target="_blank"
            rel="noreferrer"
          >
            symbolic systems
          </a>{" "}
          at stanford. in my free time, i enjoy{" "}
          <Link to="/photos">photography</Link>, cooking, and spending time with
          my dog & cat.
        </p>
      </div>
      <img
        className="w-40 sm:w-full aspect-[4/5] object-cover"
        src={ProfilePicture}
        alt="Alexa Ramachandran"
      />
    </section>

    <div className="flex flex-col gap-20">
      <section id="experience">
        <Experience />
      </section>

      <section>
        <SectionHeading>
          some <Link to="/photos">photographs</Link>
        </SectionHeading>
        <div className="grid grid-cols-3 gap-3">
          {SELECTED_PHOTOS.map(({ src, caption }) => (
            <figure key={src} className="m-0">
              <img
                src={src}
                alt={caption}
                className="w-full aspect-[3/2] object-cover block"
              />
              <figcaption className="mt-1.5 text-sm italic text-muted">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  </main>
);
