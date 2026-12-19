![Ramala Samanta — Software Developer, B.Tech CSE at IEM Kolkata, Class of 2027](docs/preview/ramala.jpg)

<p align="center">
  <a href="Ramala-Samanta.pdf"><strong>Read my résumé</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/ramala-samanta/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="#inside-the-ai-lab">AI Lab</a> &nbsp; · &nbsp;
  <a href="#run-locally">Run locally</a>
</p>

# Interactive developer portfolio

**When should a blink count as a click?** That question connects two parts of my work. Computer vision helps me interpret a gesture. Software testing helps me decide whether the interface responded the way someone intended.

I built this portfolio so visitors can try those decisions for themselves. You can select targets with a blink, drag a disc with a pinch, or run five checks against a small storefront. Each experiment sits alongside a case study explaining the design, its limitations and what I would test next.

## Inside the AI Lab

![Three featured projects illustrated by a violet eye, a blue hand mesh and a coral browser checkmark](docs/preview/projects.jpg)

| Experiment | Try it | What to watch for |
| --- | --- | --- |
| **01 · Eye-Controlled Mouse** | Calibrate at the centre, look at a numbered target, then close both eyes for at least 350 ms and reopen them. | A quick blink should leave the target alone. Compare a short blink with a deliberate one. |
| **02 · AirMouse AI** | Move your index finger over a disc, pinch to pick it up and release it inside the matching ring. | Separate thresholds for grabbing and releasing help keep the disc steady when your fingers tremble. |
| **03 · Test automation** | Run all five sign-in and search scenarios, then save the HTML report. | A rejected password is a passing test when the application correctly denies access. |

The first two experiments run inside the target board. They never move your system cursor. **No webcam?** Click the board to focus it, then use the arrow keys to move and Space to interact.

The storefront runs a JavaScript simulation. The [Python Selenium framework](https://github.com/elysian-07/selenium-python-framework-) lives in its own repository.

## Explore the portfolio

- **Recruiter Mode** brings education, skills, project highlights and résumé access together on one page.
- **RIA** offers a narrated tour. Choose a topic to hear a recorded explanation. Four illustrated expressions follow the audio as it plays.
- **Case studies** cover the three featured projects and the portfolio itself. Each explains a design decision, a way to evaluate it and a known limitation.
- **Achievements** includes 22 Coursera credentials, 5 NPTEL certificates and 5 virtual job simulations. The gallery loads a small group of previews at a time.
- **Technical journal** collects six short articles about the engineering behind the projects.

## Run locally

With Git and Python 3 installed, run these commands in Terminal or the VS Code terminal.

```bash
git clone https://github.com/elysian-07/ramala-portfolio.git
cd ramala-portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/), [AI Lab](http://127.0.0.1:8000/#/lab/eye) or [Recruiter Mode](http://127.0.0.1:8000/#/recruiter). Press **Ctrl+C** to stop the server.

Use a local server so the browser can load the worker and model files. The portfolio needs no npm installation, build step or API key.

## How camera input becomes an action

```mermaid
flowchart LR
    A[Camera] --> B[Web Worker]
    B --> C[Face or hand landmarks]
    C --> D[Blink or pinch logic]
    D --> E[Target board]
    F[Keyboard or pointer] --> E
```

The camera starts when you choose **Enable camera** and grant permission. A Web Worker runs the bundled Human models with the TensorFlow.js WebAssembly backend. Camera frames stay in the browser. The main page uses the detected landmarks to update the board, score and timer.

<details>
<summary><strong>Source guide</strong></summary>

| Files | Responsibility |
| --- | --- |
| [index.html](index.html) · [style.css](style.css) · [app.js](app.js) | Landing page, visual design and interactions |
| [content.js](content.js) · [pages.js](pages.js) | Case studies, journal entries and hash-based navigation |
| [experiments.js](experiments.js) · [lab/worker.js](lab/worker.js) | Target board, camera inference and browser test runner |
| [ria.js](ria.js) · [ria-levels.js](ria-levels.js) | Audio timing and avatar expression changes |
| [gallery.js](gallery.js) · [certificates/](certificates/) | Achievement filters and certificate previews |

</details>

<details>
<summary><strong>Deploy from GitHub to Netlify</strong></summary>

Import the repository, choose the **main** branch and select **Plain HTML**. Leave the build command empty and publish the repository root (`.`), where `index.html` lives. Use HTTPS for camera access. Once continuous deployment is enabled, pushes to `main` update the published site.

</details>
