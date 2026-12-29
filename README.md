# CodeStart — Web Workshop Front-End Project

**إعداد:** Rahma Mostafa Kheiry — Information Technology (IT)

## 1. Project idea
CodeStart is an Arabic educational website for beginners who want to understand the foundations of front-end web development. It introduces learning paths, a practical roadmap, the website idea, and a contact form demonstration.

## 2. Pages
| File | Purpose |
|---|---|
| `index.html` | Home page and overview |
| `courses.html` | Six learning topics with live search and category filtering |
| `roadmap.html` | Five learning stages, a pre-publishing checklist, and FAQ accordion |
| `about.html` | Website idea, audience, and educational principles |
| `contact.html` | Contact form with JavaScript validation |

Every page has a unique title and meta description, the same navigation and footer, and a visible active-page indicator.

## 3. Technologies
- HTML5 semantic structure (`header`, `nav`, `main`, `section`, `article`, `footer`, `form`).
- CSS3, Flexbox, CSS Grid, media queries, and responsive layouts.
- JavaScript DOM events and client-side validation.
- `localStorage` for remembering the selected light/dark theme.
- Git and GitHub for version control and repository hosting.
- GitHub Pages for publishing the static website.

## 4. JavaScript interactions
1. Mobile navigation menu opens and closes.
2. Light/dark theme toggle, with the preference saved in `localStorage`.
3. Live search and category filtering on the courses page, including an empty-results message.
4. FAQ accordion on the roadmap page.
5. Contact form validation for name, email format, and message length. Each invalid field receives its own error message; valid submission shows a success message.

## 5. Form validation rules
- Name: at least 2 characters.
- Email: must match a basic email pattern such as `name@example.com`.
- Message: at least 10 characters.
- Validation is performed in JavaScript; the form uses `novalidate` so browser-only required validation is not the sole mechanism.

**Important:** The form is a front-end demonstration. It validates the data and shows a success state in the browser, but does not send or store messages on a server. The assignment states that no backend or database is required.

## 6. File structure
```text
CodeStart_Web_Workshop_Final/
├── index.html
├── courses.html
├── roadmap.html
├── about.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── home.jpg
    ├── courses.jpg
    ├── roadmap.jpg
    ├── about.jpg
    └── contact.jpg
```

All included JPG images are locally stored, optimized, and under approximately 300 KB each. Each image used in a page has meaningful Arabic alternative text.

## 7. Run locally
1. Extract the ZIP archive.
2. Open the extracted folder in VS Code.
3. Open `index.html` in a browser, or use the Live Server extension.
4. Test the navigation, theme button, search/filter, FAQ, and contact form.

## 8. Publish with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com/.
2. Create a **public** repository, for example `codestart-web-workshop`.
3. Upload the contents of this project folder to the repository root. Do not upload only the ZIP file. Make sure `index.html` is visible at the top level of the repository.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to finish publishing. Copy the live URL shown in the Pages section.
8. Submit both:
   - Live website URL: `https://YOUR-USERNAME.github.io/codestart-web-workshop/`
   - Public repository URL: `https://github.com/YOUR-USERNAME/codestart-web-workshop`

Replace `YOUR-USERNAME` with the actual GitHub username. The example URL is not a live link until the repository is created and published.

## 9. Final checks before submission
- Open all five pages and click every navigation link.
- Check the site at mobile width (~375px), tablet width (~768px), and desktop width (1280px or wider).
- Confirm that images load and that no horizontal scrolling or overlapping text appears.
- Test the form with an invalid email and short message, then with valid values.
- Open browser developer tools and check the Console for errors.
- Confirm the repository is public and `index.html` is at the repository root.

## 10. Academic note
AI tools are permitted by the assignment, but the student must understand every line submitted and be able to explain and modify it. Review the code and practice explaining the navigation, responsive CSS, JavaScript interactions, and form validation before the project defense.
