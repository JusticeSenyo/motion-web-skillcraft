# Motion web skillcraft

A Claude skill for two jobs: websites (live 3D and scroll video included) and motion graphics videos. You bring a concept, even a vague one. It works out which of the two you want, asks a few easy questions, studies real sites in your field, offers three directions, and builds the one you pick.

## Install in Claude Code

Inside Claude Code, type these two lines, one after the other:

    /plugin marketplace add JusticeSenyo/motion-web-skillcraft
    /plugin install motion-web-skillcraft@motion-web-skillcraft

Then type `/reload-plugins` or start a new session. Ask for a website or a video in your own words and it starts by itself, or call it with `/motion-web-skillcraft:motion-web-skillcraft`. Its first reply is a few quick questions, and it opens with "Motion web skillcraft". If a page is built without that line, the skill was not used: call it by name. Say "you choose" to skip the questions.

**Get a newer version**, inside Claude Code:

    /plugin marketplace update motion-web-skillcraft
    /plugin update motion-web-skillcraft@motion-web-skillcraft
    /reload-plugins

**What to have on the computer** (Windows, macOS or Linux):

| | Needed for | On Windows |
|---|---|---|
| [Git](https://git-scm.com) | installing the skill | `winget install Git.Git` |
| [Node.js](https://nodejs.org) 18 or newer | checking pages, making videos | `winget install OpenJS.NodeJS.LTS` |
| Chrome or Edge | the same | Edge is already there |
| [ffmpeg](https://ffmpeg.org) | videos and scroll films only | `winget install Gyan.FFmpeg` |
| Python with numpy | only to compose a soundtrack | `winget install Python.Python.3.13`, then `py -m pip install numpy` |

Open a new terminal after installing any of them. Claude checks for these itself and says what is missing.

## What is inside

- `skills/motion-web-skillcraft/`: the skill. `SKILL.md` is the path, `references/` holds each craft, `scripts/` the tools
- `examples/3d-story`: a cocoa pod that turns into a chocolate bar, made from one sentence, with the research and the decision behind it
- `examples/website`: sample product page with a 3D model that comes apart and a scroll film. Serve the folder with any local web server, for example `npx serve examples/website`.
- `examples/details`: seven finishing details (section and page transitions, parallax, scroll, pointer, media and small reactions), working on one page
- `examples/vague-prompt`: what the skill makes from "a website for a coffee shop", next to a typical generic version (`before.html`)
- `examples/showpieces`: ten big effects to try (dots, wipe, falling page, exploded view, jelly cards, page road, flavour spin, photo tunnel, spiral gallery, letter door)
- `examples/type`: four invented businesses, each with typefaces chosen from its own world, and the headline this skill never makes
- `examples/film-vertical`: 16 second vertical film for an invented kente weaver, with its page and soundtrack script
- `examples/video`: sample 10 second film, its source page and its soundtrack script

Render the video again:

    cd examples/video
    npm i playwright-core
    python3 sound.py track.wav      (on Windows: py sound.py track.wav)
    node ../../skills/motion-web-skillcraft/scripts/render.mjs video.html out.mp4 1920 1080 30 10 track.wav

## Credits

Builds on ideas from [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) and [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) (MIT). All typefaces in the examples (Anybody, Dela Gothic One, Instrument Sans and Serif, Gelasio, DynaPuff, Andika, Saira, Saira Stencil, Squada One, Source Sans 3) are under the SIL Open Font License.
"Tamber" and "Forty" are imaginary brands.
