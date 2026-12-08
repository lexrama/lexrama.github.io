import { SectionHeading } from "./Experience";

const links = [
  { label: "email", href: "mailto:alexaramachandran@gmail.com" },
  { label: "linkedin", href: "https://linkedin.com/in/lex-rama" },
  { label: "github", href: "https://github.com/lexrama" },
  { label: "instagram", href: "https://instagram.com/lex.rama" },
];

export const Contact = () => (
  <div>
    <SectionHeading>find me elsewhere:</SectionHeading>
    <p className="m-0">
      {links.map(({ label, href }, i) => (
        <span key={label}>
          {i > 0 && <span className="text-muted"> | </span>}
          <a
            href={href}
            {...(href.startsWith("mailto")
              ? {}
              : { target: "_blank", rel: "noreferrer" })}
          >
            {label}
          </a>
        </span>
      ))}
    </p>
  </div>
);
