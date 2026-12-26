import React from "react";
import { NAV_SECTIONS } from "../hooks/useScrollSpy";

// Icons SVG
const FacebookIcon = (props) => (
  <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M26 20v-3c0-1.3.3-2 2.4-2H31v-5h-4c-5 0-7 3.3-7 7v3h-4v5h4v15h6V25h4.4l.6-5h-5z" />
  </svg>
);
const GithubIcon = (props) => (
  <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M13.18 11.309c-.718 0-1.3.807-1.3 1.799 0 .994.582 1.801 1.3 1.801s1.3-.807 1.3-1.801c-.001-.992-.582-1.799-1.3-1.799zm4.526-4.683c.149-.365.155-2.439-.635-4.426 0 0-1.811.199-4.551 2.08-.575-.16-1.548-.238-2.519-.238-.973 0-1.945.078-2.52.238C4.74 2.399 2.929 2.2 2.929 2.2c-.789 1.987-.781 4.061-.634 4.426C1.367 7.634.8 8.845.8 10.497c0 7.186 5.963 7.301 7.467 7.301l1.734.002 1.732-.002c1.506 0 7.467-.115 7.467-7.301 0-1.652-.566-2.863-1.494-3.871zm-7.678 10.289h-.056c-3.771 0-6.709-.449-6.709-4.115 0-.879.31-1.693 1.047-2.369C5.537 9.304 7.615 9.9 9.972 9.9h.056c2.357 0 4.436-.596 5.664.531.735.676 1.045 1.49 1.045 2.369 0 3.666-2.937 4.115-6.709 4.115zm-3.207-5.606c-.718 0-1.3.807-1.3 1.799 0 .994.582 1.801 1.3 1.801.719 0 1.301-.807 1.301-1.801 0-.992-.582-1.799-1.301-1.799z" />
  </svg>
);
const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      fillRule="evenodd"
      d="M22.0367422,22 L17.8848745,22 L17.8848745,15.5036305 C17.8848745,13.9543347 17.85863,11.9615082 15.7275829,11.9615082 C13.5676669,11.9615082 13.237862,13.6498994 13.237862,15.3925291 L13.237862,22 L9.0903683,22 L9.0903683,8.64071385 L13.0707725,8.64071385 L13.0707725,10.4673257 L13.1276354,10.4673257 C13.6813927,9.41667396 15.0356049,8.3091593 17.0555507,8.3091593 C21.2599073,8.3091593 22.0367422,11.0753215 22.0367422,14.6734319 L22.0367422,22 Z M4.40923804,6.81585163 C3.07514653,6.81585163 2,5.73720584 2,4.40748841 C2,3.07864579 3.07514653,2 4.40923804,2 C5.73720584,2 6.81585163,3.07864579 6.81585163,4.40748841 C6.81585163,5.73720584 5.73720584,6.81585163 4.40923804,6.81585163 L4.40923804,6.81585163 Z M6.48604672,22 L2.32980492,22 L2.32980492,8.64071385 L6.48604672,8.64071385 L6.48604672,22 Z"
    />
  </svg>
);

const socials = [
  ["Facebook", "https://www.facebook.com/caraancarl/", FacebookIcon, "h-8 w-8"],
  ["GitHub", "https://github.com/CarlCaraan", GithubIcon, "h-6 w-6"],
  ["LinkedIn", "https://www.linkedin.com/in/caraancarlaaron/", LinkedinIcon, "h-6 w-6"],
];

function Footer() {
  return (
    <footer className="mt-8 pb-12 lg:pb-16" id="footer">
      <div className="section-container">
        <div className="h-0.5 rounded-full bg-gradient-to-r from-[#8a67d8] via-[#e85a9e] to-[#ffad75]" />

        <div className="mt-8 flex flex-col items-center gap-8 lg:mt-12 lg:flex-row-reverse lg:justify-between">
          {/* The four links always share one row, down to 320px screens */}
          <nav
            aria-label="Footer"
            className="flex w-full max-w-sm justify-between text-sm min-[360px]:text-base lg:w-auto lg:max-w-none lg:gap-x-10 lg:text-lg"
          >
            {NAV_SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} className="nav-link group">
                {id}
                <span className="nav-underline" />
              </a>
            ))}
          </nav>

          <ul aria-label="Social links" className="flex gap-4">
            {socials.map(([name, href, Icon, size]) => (
              <li key={name}>
                <a
                  aria-label={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-12 w-12 items-center justify-center rounded-full border border-grayLighter duration-300 hover:border-accent dark:border-grayLightest dark:hover:border-accent"
                >
                  <Icon
                    aria-hidden="true"
                    className={`${size} fill-grayLighter duration-300 group-hover:fill-accent dark:fill-grayLightest`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-grayLighter lg:text-left lg:text-base dark:text-grayLightest">
          &copy; C.Caraan {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
