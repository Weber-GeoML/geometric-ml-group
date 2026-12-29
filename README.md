# Geometric Machine Learning Group — GitHub Pages upload

This folder contains the finished static website, including the compact Melanie Weber profile card and Follow button. No installation, compilation, theme, or custom GitHub Actions workflow is needed. It preserves the current demo's HTML, styles, images, fonts, navigation, and slideshow.

## Upload using the GitHub website

1. Unzip the download and open the `weber-group-github-pages` folder.
2. Create a new repository, for example `geometric-ml-group`, under your account or the `Weber-GeoML` organization if you have permission. For the straightforward GitHub Free setup, use a **public** repository. Its files and website will be public; do not add private documents or credentials. Do not overwrite an unrelated repository.
3. In that repository, use **Add file → Upload files** (or **uploading an existing file** on the empty-repository screen).
4. Drag the **contents** of this folder into the upload area: the HTML files, the `assets` folder, `README.md`, and `.nojekyll`. Do not upload the ZIP or the enclosing `weber-group-github-pages` folder. Preserve the folders inside `assets`.
5. Commit the files to `main`. If repository rules require a pull request, use that process and merge it into `main`; do not disable the rules.

At the repository's top level you should see `index.html`, `people.html`, `publications.html`, the other HTML pages, and `assets/` beside one another. There should not be an extra enclosing folder or a `dist/` folder.

The package contains 75 files, so it fits within GitHub's 100-file browser-upload limit. Its largest file is approximately 1.9 MB, below the 25 MiB per-file limit.

### Do not miss `.nojekyll`

This hidden marker tells GitHub to serve the prebuilt site without Jekyll processing. Check that it appears in the repository after uploading. On macOS, Command–Shift–Period reveals hidden files in Finder; on Windows, enable hidden items in File Explorer. If it was omitted, add a file named exactly `.nojekyll` at the repository root using **Add file → Create new file** and commit it. It needs no content.

## Enable GitHub Pages

Open **Settings → Pages** and use:

| Setting | Value |
| --- | --- |
| Source | Deploy from a branch |
| Branch | main |
| Folder | /(root) |

Save, then wait for the Pages deployment to finish. The **Actions** tab shows progress or errors; **Settings → Pages → Visit site** gives the actual published address. Allow up to about ten minutes.

If the owner is `Weber-GeoML` and the repository is `geometric-ml-group`, the usual address is `https://weber-geoml.github.io/geometric-ml-group/`. Use the address GitHub displays, especially if the organization already has a custom domain. No special repository name is necessary for this project-site setup.

The local asset and navigation paths are relative, so the site works at both a project URL and a domain root. The three research-theme links intentionally go to Melanie Weber's personal website.

## Test and update

Check the homepage, People, Publications, News, an individual news article, Open positions, and Contact. Test on a phone as well as a desktop; check the slideshow, keyboard navigation, and footer policy links. The X card displays without loading an X feed; X may ask visitors to sign in after they click Follow.

For later updates, upload changed HTML files and assets at the same paths and commit them to `main`. GitHub Pages republishes that branch. Remove obsolete files deliberately: uploading replacements does not remove old pages. This is the ready-to-publish export, not the content-generation source project.

Optional local preview: open a terminal in this folder, where `index.html` is visible, then run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. No build step is required.

## Keep the Harvard domain unchanged until ready

No `CNAME` file is included and no DNS, GitHub, or existing hosting settings have been changed.

To use `weber.seas.harvard.edu` later, coordinate the cutover with the Harvard/SEAS domain administrator after branding and accessibility review. Configure and verify the custom domain in GitHub before the administrator changes DNS. For a repository owned by `Weber-GeoML`, the subdomain CNAME target would be `weber-geoml.github.io` — **not** a repository URL or path. Preserve GitHub's generated `CNAME` file in subsequent uploads. Enable HTTPS once its certificate is ready. Plan how to preserve or redirect the previous WordPress URLs before switching.

The four Harvard policy links and existing accessibility improvements remain included. Automated checks are not a certification of WCAG 2.1 AA compliance or SEAS branding approval; manual review is still required before the Harvard-domain launch.

Google Analytics is unchanged: the existing property loads only at `weber.seas.harvard.edu`, not on the GitHub staging domain or localhost. This prevents test visits being recorded. Retain Harvard's approved consent/privacy configuration when launching at the Harvard domain.

## Troubleshooting

- **404 or README shown instead of the website:** confirm that `index.html` is at the root of `main`, and Pages is set to `main` / `/(root)`.
- **Missing styles or images:** confirm the entire `assets/` folder was uploaded with its subfolders and filenames intact.
- **Old version:** check the latest Pages deployment under Actions, then refresh the browser after it succeeds.
- **Pages option unavailable:** ask the repository or organization administrator to confirm your permissions and Pages availability. Do not bypass branch or organization policies.

## Official GitHub references

- [Upload files](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [Configure the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Create a Pages site and disable Jekyll](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Manage a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

Instructions checked against GitHub documentation on December 29, 2026.
