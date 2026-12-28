# Women in Tech Club website

The website of the Women in Tech Club at Carnegie Mellon University Africa. It builds to plain
HTML, CSS and JavaScript, so any static host can serve it and there is no server or database to run.

## Run it in VS Code

You need [VS Code](https://code.visualstudio.com), [Git](https://git-scm.com/downloads) and
[Bun](https://bun.sh). Use Bun rather than npm, whose installer currently fails on this project's
dependencies. You don't need to install Node.js.

1. **Install Bun.** On Windows, run this in PowerShell:

   ```powershell
   powershell -c "irm bun.sh/install.ps1 | iex"
   ```

   On macOS or Linux, run this in a terminal:

   ```sh
   curl -fsSL https://bun.sh/install | bash
   ```

   Then close every VS Code window and open it again, so that it can find Bun.

2. **Get the code.** In VS Code, press `Ctrl+Shift+P` (`Cmd+Shift+P` on a Mac), choose
   **Git: Clone**, paste this repository's address and pick a folder. Choose **Open** when VS Code
   offers to open the project. On Windows, pick a folder outside OneDrive, which can slow the
   project down.

3. **Install the dependencies.** Open a terminal with **Terminal > New Terminal** and run:

   ```sh
   bun install
   ```

4. **Start the site.**

   ```sh
   bun run dev
   ```

   Open the address it prints, usually <http://localhost:5173>. The page updates when you save a
   file. Press `Ctrl+C` in the terminal to stop the site.

### Other commands

```sh
bun run test     # run the tests
bun run build    # create the finished site in dist/client
bun run preview  # look at the finished site
```

### If something goes wrong

| Problem                                         | Fix                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------- |
| `bun` is not recognized, or command not found   | Close every VS Code window and open it again. If it still fails, reinstall Bun. |
| `Cannot find module`, or imports underlined red | Run `bun install`.                                                              |
| The terminal says it can't find `package.json`  | Use **File > Open Folder** to open the folder that contains `package.json`.     |

## Add news

Use the form at [app.pagescms.org](https://app.pagescms.org). Nobody has to touch the code.

**Set it up once**, with a GitHub account that can change this repository:

1. Sign in with GitHub and install the Pages CMS app on this repository when it asks.
2. Open the repository, on the `main` branch.
3. Under **Collaborators**, invite the people who write the news by email. They don't need a GitHub
   account.

**Add a story:** open **News**, add an entry, fill in the form and save. The host rebuilds the site
and the story appears after a few minutes.

If a story has a mistake that the form didn't catch, the build stops with a message naming the file,
and the live site stays as it was. To add a story without the form, copy a file in
`src/content/news/` and change the text. Photos go in `public/photos/`.

## Put it online

**On Vercel**, import the repository at [vercel.com/new](https://vercel.com/new) and choose
**Deploy**. The settings are already in `vercel.json`. After that, every change to `main` goes live
by itself.

**On another static host**, such as Netlify or Cloudflare Pages, connect the repository and set:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | None / Other    |
| Build command    | `bun run build` |
| Output directory | `dist/client`   |

Or run the build yourself and upload the contents of `dist/client`. The site expects to live at the
root of its domain, not in a subfolder.

## Contact form

Messages are emailed to the club by [Web3Forms](https://web3forms.com):

1. Create a free access key there with the club's email address.
2. Add it to your host as the environment variable `VITE_WEB3FORMS_ACCESS_KEY` (locally, copy
   `.env.example` to `.env`).
3. Rebuild the site and send yourself a test message.

Until a key is set, the form opens the visitor's own email app with the message filled in.

## Where things are

- `src/content/news/`: the stories on the news page, one file each
- `src/content/news.ts`: reads and checks those files
- `.pages.yml`: the news form; keep its fields the same as in `src/content/news.ts`
- `src/components/site/leadership.tsx`: the committee's names, roles and photos (put pictures in
  `public/team/`, then add each one's path as `photo`)
- `src/components/site/illustrations.tsx`: the animated card illustrations
- `src/components/site/`: the sections of the page (hero, purpose, partners, leadership, contact)
- `src/routes/__root.tsx`: page title, description, fonts
- `src/styles.css`: colors and animation
- `public/`: logo, partner logos, favicon
