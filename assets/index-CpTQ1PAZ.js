(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const o of e)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function n(e){const o={};return e.integrity&&(o.integrity=e.integrity),e.referrerPolicy&&(o.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?o.credentials="include":e.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(e){if(e.ep)return;e.ep=!0;const o=n(e);fetch(e.href,o)}})();class l extends HTMLElement{studentName;constructor(){super(),this.attachShadow({mode:"open"}),this.studentName="Mark Evola"}async connectedCallback(){this.shadowRoot.innerHTML=`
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
                <li><a href="/#about">About</a></li>
                <li><a href="/#projects">Projects</a></li>
                <li><a href="/#skills">Skills</a></li>
                <li><a href="/#contact">Contact</a></li>
              </ul>
          </nav>
      </header>
      <slot></slot>
      <footer>
          <p>&copy; <span id="footer-year"></span> ${this.studentName}. All rights reserved.</p>
      </footer>
    `;const t=this.shadowRoot?.getElementById("footer-year");t?t.innerText=new Date().getFullYear().toString():console.error("Couldn't update footer year.")}}function a(){customElements.define("page-layout",l)}const c=[{title:"Project One",description:"This is project one."},{title:"Project Two",description:"This is project two."}],d=["Skill 1","Skill 2","Skill 3"];function u(){const r=document.getElementsByClassName("projects")[0];for(const t of c){const n=document.createElement("div");n.classList.add("card");const s=document.createElement("h3"),e=document.createElement("p");s.innerText=t.title,e.innerText=t.description,n.appendChild(s),n.appendChild(e),r.appendChild(n)}}function f(){const r=document.getElementsByClassName("skills-list")[0];for(const t of d){const n=document.createElement("li");n.innerText=t,r.appendChild(n)}}function p(){const r=document.getElementById("visited-counter");if(!r){console.error("could not find visited counter!");return}const t=localStorage.getItem("visitors"),s=(t?Number(t)+1:1).toString();localStorage.setItem("visitors",s),r.innerText=s}a();u();f();p();
