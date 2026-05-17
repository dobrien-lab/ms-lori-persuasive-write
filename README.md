# Thinking of Great Reasons

A static single-page web app adapted from the "Thinking of great reasons to support your persuasive text" worksheet for student writers.

Students can:

- Plan their audience, topic, and opinion
- Choose yes or no for each worksheet reason
- Explain their thinking in kid-friendly writing boxes
- Build a persuasive paragraph from their strongest reasons
- Copy the finished paragraph
- Render a styled letter that can be printed and signed
- Keep work through browser auto-save

## Running the App

Open `index.html` in a browser. No build step or server is required.

For local preview, you can also run a simple static server from this folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Publishing on GitHub Pages

1. Create a new GitHub repository.
2. Upload or commit these project files.
3. In the repository, go to **Settings** > **Pages**.
4. Set the source to the main branch and root folder.
5. Open the Pages link GitHub gives you.

This app is fully static and does not need a build step.

## Files

- `index.html` contains the app structure.
- `styles.css` contains the visual design.
- `script.js` contains the reason-card logic, auto-save, and paragraph builder.
- `images/tewksbury-bob.png` contains the Step 1 illustration.

## Student Privacy Note

Auto-save uses the student's own browser storage. It does not send data anywhere.

On shared devices, students should use **Clear** when they are done.
