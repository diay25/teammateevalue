# Team Member Evaluation

Students enter their name or student number, confirm who they are, then rate each teammate one at a time on Participation, Contribution, Innovation, Spirit and Proactiveness (1 = very poor, 5 = extraordinary), plus "Would you like to work with this person again?" (Yes/No). They finish with "Who is the star of your team?" and a comment, review their scores, and submit.

The class roster is **not** in this repository. It lives only inside the private Google Apps Script, so student numbers are never published.

## Setup
1. Create a new Google Sheet (e.g. "Team member evaluation – responses").
2. **Extensions → Apps Script**, replace the sample code with `Code.gs` (kept outside this repo), save.
3. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone**. Copy the `/exec` URL.
4. Paste it into `backendUrl` in `config.js`.

## Where answers go
- **Ratings** tab: one row per student per teammate, with each score, the total (out of 25) and the yes/no answer.
- **Overall** tab: one row per student, with "star of the team" and the comment.

Every submission is kept. Each row has a **Status** column: when a student submits again, their earlier rows change to `Replaced` and the new ones are `Current`. Filter on `Current` for the final answers. A repeat visit always starts with a blank form; earlier answers are never shown on the page.

## Optional deadline
Set `deadline` in `config.js` and `DEADLINE` in `Code.gs` to the same time (e.g. `2026-12-12T23:59:00-05:00`), then redeploy the script (**Deploy → Manage deployments → Edit → New version**).
