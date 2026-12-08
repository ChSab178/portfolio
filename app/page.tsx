export default function Home() {
  return (
    <main className="wrap">
      <h1>Hammad Asghar</h1>
      <p className="tagline">
        Full-Stack Web Developer — React &amp; Next.js websites, Flutter
        mobile apps
      </p>
      <p>
        I&apos;m a developer based in Pakistan, building responsive websites
        with React and Next.js, and mobile apps with Flutter. I have 3 years
        of experience building web and Flutter apps. I speak English and Urdu.
      </p>
      <p>
        <a className="btn" href="https://www.fiverr.com/hammad_178">
          Hire me on Fiverr
        </a>
        <a
          className="btn secondary"
          href="https://github.com/ChSab178"
        >
          GitHub
        </a>
      </p>

      <h2>What I do</h2>
      <ul>
        <li>
          Responsive landing pages and business websites in React / Next.js
        </li>
        <li>Flutter app screens and simple apps from a Figma design</li>
        <li>
          Clean, responsive layouts that work on mobile, tablet, and desktop
        </li>
      </ul>

      <h2>Tech I use</h2>
      <div className="badges">
        {[
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Flutter",
          "Dart",
          "HTML",
          "CSS",
          "Tailwind CSS",
          "Git",
        ].map((tech) => (
          <span className="badge" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <h2>Open source</h2>
      <div className="card">
        <h3>
          <a href="https://github.com/modelcontextprotocol/python-sdk/pull/3993">
            modelcontextprotocol/python-sdk #3993
          </a>
        </h3>
        <p>
          fix: prefix OAuth routes with the issuer URL path (Fixes #1335).
          When the authorization server sits behind a gateway with a custom
          base path, the OAuth endpoints are now served under that path,
          matching the metadata the server advertises.
        </p>
      </div>

      <h2>Connect</h2>
      <p>
        <a href="https://github.com/ChSab178">GitHub</a> ·{" "}
        <a href="https://www.fiverr.com/hammad_178">Fiverr</a> ·{" "}
        <a href="https://www.linkedin.com/in/hammad-asghar-a879b1414/">
          LinkedIn
        </a>{" "}
        · <a href="https://x.com/itx_choudhary17">X</a>
      </p>

      <footer>© 2026 Hammad Asghar — hammadasghar.is-a.dev</footer>
    </main>
  );
}
