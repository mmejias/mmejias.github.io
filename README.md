# marlonmejias.com

A static website. There is nothing to install or build: edit a file, commit it, and GitHub Pages publishes the change.

## Before you publish

Open `assets/contact.js` and put your email address between the quotes. Every contact link on the site uses it. Until you do, those links go to your UNC Charlotte directory page.

## Put it online

1. Create a public repository on GitHub, for example `marlonmejias.com`.
2. Choose **Add file > Upload files**. Drag in everything inside this folder, not the folder itself, so that `index.html` sits at the top level. Commit.
3. Open **Settings > Pages**. Under **Source**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/marlonmejias.com/`.

## Connect marlonmejias.com

Do this after the site works at its github.io address.

1. In **Settings > Pages > Custom domain**, enter `marlonmejias.com` and save. GitHub adds a `CNAME` file to the repository; keep it.
2. At your domain registrar, add these DNS records:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-USERNAME.github.io |

3. When GitHub shows that the DNS check passed, turn on **Enforce HTTPS**. DNS changes can take up to a day.

## Add your files

Upload these with the exact names shown. The site detects each one, with no code to change.

| File | What happens |
| --- | --- |
| `assets/photos/portrait.jpg` | Replaces the diagram at the top of the homepage |
| `assets/photos/presentations.jpg`, `workshops.jpg`, `collaboration.jpg` | Turns "Research in practice" into a photo carousel |
| `assets/cv.pdf` | Shows a "Download CV" button on the About page |

Use a public version of the CV: anything in the PDF, including a phone number or proposals under review, becomes searchable.

## Edit the text

| To change | Open |
| --- | --- |
| Homepage | `index.html` |
| Research directions, funding, doctoral researchers | `research.html` |
| Publications | `publications.html` |
| Courses and K-12 programs | `teaching.html` |
| Biography, CV summary, talks, service | `about.html` |
| Colors, type, spacing | `assets/style.css` |

**Add a publication:** in `publications.html`, copy one `<li data-type="...">` block, paste it under the right year, and change the text. `data-type` is `journal`, `conference`, `chapter`, or `session`.

**Add LinkedIn:** near the bottom of each page, find the LinkedIn comment, add your address, and remove the comment marks.
