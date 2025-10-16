import "./style.css";
import setupPageLayoutElement from "./custom-elements/PageLayout.ts";

type Project = {
  title: string;
  description: string;
};

const PROJECTS: Project[] = [
  {
    title: "Project One",
    description: "This is project one.",
  },
  {
    title: "Project Two",
    description: "This is project two.",
  },
];

const SKILLS: string[] = ["Skill 1", "Skill 2", "Skill 3"];

function setupProjects() {
  const projectsSection = document.getElementsByClassName("projects")[0];

  for (const project of PROJECTS) {
    const div = document.createElement("div");
    div.classList.add("card");

    const h3 = document.createElement("h3");
    const p = document.createElement("p");

    h3.innerText = project.title;
    p.innerText = project.description;

    div.appendChild(h3);
    div.appendChild(p);
    projectsSection.appendChild(div);
  }
}

function setupSkills() {
  const skills = document.getElementsByClassName("skills-list")[0];

  for (const skill of SKILLS) {
    const li = document.createElement("li");

    li.innerText = skill;

    skills.appendChild(li);
  }
}

function displayVisitedCounter() {
  const visitedCounter = document.getElementById("visited-counter");

  if (!visitedCounter) {
    console.error("could not find visited counter!");
    return;
  }

  const currentCount = localStorage.getItem("visitors");

  const nextCount = !currentCount ? 1 : Number(currentCount) + 1;
  const nextCountString = nextCount.toString();

  localStorage.setItem("visitors", nextCountString);

  visitedCounter.innerText = nextCountString;
}

setupPageLayoutElement();
setupProjects();
setupSkills();
displayVisitedCounter();
