ENTRA VS AZURE ROLES QUIZ

Files:
- index.html: quiz website
- api/src/functions/score.js: Azure Function that calculates results
- api/package.json: Azure Functions dependency
- api/host.json: Functions host configuration

Deploy with Azure Static Web Apps:
1. Upload these files to the root of a GitHub repository.
2. In Azure Portal, create a Static Web App.
3. Choose Free plan, GitHub, your repository and main branch.
4. Build details for this plain HTML app:
   App location: /
   API location: api
   Output location: (leave blank)
5. Create the app and wait for the GitHub Actions workflow to finish.
6. Open the Static Web App URL. The website calls POST /api/score.

This is a learning demo. The answer key is stored in the Function code.
