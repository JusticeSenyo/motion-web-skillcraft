# Motion web skillcraft

A Claude skill for two jobs: websites (live 3D and scroll video included) and motion graphics videos. It first works out which one is wanted.

- `skills/motion-web-skillcraft/SKILL.md`: the skill
- `examples/website`: sample product page with a 3D model that comes apart and a scroll film. Serve the folder with any local web server, for example `npx serve examples/website`.
- `examples/details`: seven finishing details (section and page transitions, parallax, scroll, pointer, media and small reactions), working on one page
- `examples/vague-prompt`: what the skill makes from "a website for a coffee shop", next to a typical generic version (`before.html`)
- `examples/video`: sample 10 second film, its source page, its soundtrack script and the renderer

Render the video again:

    cd examples/video
    npm i playwright-core
    python3 sound.py track.wav
    CHROME=/path/to/chrome node render.mjs video.html out.mp4 1920 1080 30 10 track.wav

## Credits

Builds on ideas from [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) and [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) (MIT). The Anybody typeface is under the SIL Open Font License.
"Tamber" is an imaginary product.
