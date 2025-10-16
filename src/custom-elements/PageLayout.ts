class PageLayout extends HTMLElement {
  private studentName: string;
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.studentName = "Mark Evola";
  }

  public async connectedCallback() {
    this.shadowRoot!.innerHTML = `
      <style>
        :host {
          width: 100vw;
        }

        header {
          background: #111;
          padding: 1rem 0;
        }

        .navbar {
          width: 90%;
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          color: #fff;
          font-size: 1.4rem;
          font-weight: bold;
        }

        .nav-links {
          list-style: none;
          display: flex;
          gap: 1.5rem;
        }

        .nav-links a {
          color: #fff;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s;
        }

        .nav-links a:hover {
          color: #00bfa6;
        }

        footer {
          background: #111;
          color: #aaa;
          text-align: center;
          padding: 1rem 0;
          margin-top: 3rem;
          font-size: 0.9rem;
        }
      </style>
      <header>
          <nav class="navbar">
              <div class="logo">${this.studentName}</div>
              <ul class="nav-links">
                <li><a href="/10-13-EXEWebsiteDevelopmentPt1/#about">About</a></li>
                <li><a href="/10-13-EXEWebsiteDevelopmentPt1/#projects">Projects</a></li>
                <li><a href="/10-13-EXEWebsiteDevelopmentPt1/#skills">Skills</a></li>
                <li><a href="/10-13-EXEWebsiteDevelopmentPt1/#contact">Contact</a></li>
              </ul>
          </nav>
      </header>
      <slot></slot>
      <footer>
          <p>&copy; <span id="footer-year"></span> ${this.studentName}. All rights reserved.</p>
      </footer>
    `;

    // Update the footer year.
    const txt = this.shadowRoot?.getElementById("footer-year");
    if (!txt) {
      console.error("Couldn't update footer year.");
    } else {
      txt.innerText = new Date().getFullYear().toString();
    }
  }
}

export default function setupPageLayoutElement() {
  customElements.define("page-layout", PageLayout);
}
