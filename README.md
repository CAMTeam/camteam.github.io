# Colossus Addon Mod documentation

The documentation of the **Colossus Addon Mod (CAM)** for SimCity 4, published at
**https://camteam.github.io/**.

It covers every component of CAM: the RCI Controller, the SC4 System Integration Module
(SC4SIM), NEON, the Specialization Casino and the Ordinances. Published so far: the SC4SIM Player Guide and
Modding Specification, the NEON documentation (from the NEON repository and the AMPS manual), the RCI Controllers,
New_Properties.xml (CAM Version) and the Ordinances.

The site follows the model of the [NAM documentation](https://github.com/NAMTeam/namteam.github.io):
a [Hugo](https://gohugo.io/) site based on Doks, with the same organisation of the contents.

## Where the contents are

| Folder | What goes there |
| --- | --- |
| `content/docs/getting-started/` | Installing CAM and its components, the first city |
| `content/docs/feature-guides/<component>/` | How each system works in game (players) |
| `content/docs/tech-specs/<component>/` | Properties, identifiers and interfaces (modders) |
| `content/docs/reference/` | Cheats, settings, troubleshooting, credits |
| `content/components/` | The list of CAM components and their documentation |

To document a new component, add a folder with an `_index.md` under `feature-guides/` and
`tech-specs/`, as `sc4sim/` does. The sidebar and the home page pick it up by themselves.

## Working on the site

Prerequisites: [Git](https://git-scm.com/) and [Node.js](https://nodejs.org/) 22 or newer.

```sh
git clone https://github.com/CAMTeam/camteam.github.io camdocs && cd camdocs
npm install          # also downloads Hugo extended 0.125.6
npm run start        # live preview at http://localhost:1313
npm run build        # production build in ./public
```

Every push to `master` builds the site and deploys it to GitHub Pages
(`.github/workflows/pages.yml`). Pull requests are built but not deployed.

### Writing conventions

- One page per Markdown file, with `title`, `description`, `lead`, `weight` and `url` in the front matter.
- Gameplay tips: `{{< alert context="success" >}}`. Things to know before acting: `{{< alert context="warning" >}}`.
- Bar charts: the `bars` shortcode (`label | value | series`, series `real`, `maxis`, `bsc`, `sim`).
- The site is in English. To add Italian later, see the comment in `config/_default/languages.toml`.

## License

MIT, except the NEON pages based on the AMPS documentation by RobertaME, which are CC BY-NC-SA
(front matter `amps: true`). Content copyright CAM Team; the site framework comes from the NAM documentation
(NAM Team) and Doks (Henk Verlinde). See [LICENSE](LICENSE).
