# Use of AI declaration

This file documents use of artificial intelligence during development of the project. Noroff School of Technology and Digital Media encourages students to embrace use of AI in their frontend profession. However, use of AI during this exam project is limited and must be documented. Allowed uses copied from Noroff's pages:

## Allowed Uses

For this specific assignment, you may use artificial intelligence tools only in ways that align with the allowed uses:

- Brainstorming ideas, naming, and wireframe suggestions.
- Explain concepts (e.g. APIs, async/await, Tailwind, validation).
- Debug errors when you understand and can explain the fix.
- Get suggestions for improving code structure or readability.
- Help rephrase comments, documentation, or commit messages.

## Log format

To document usage, this file will follow a template from Noroff as shown below:

Tool used: (Name of AI tool, version, name of distributer)
Date: (Date when the tool was used)
Purpose: (Declare/explain why and how the tool was used)
Outcome: (What results were produced? What did you learn? How did you implement it?)

# Log entries

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 26.11.2026
Purpose: Formatting the brief into README markdown format.
Outcome: Markdown formatting on the brief so that the README was more accessible.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 28.11.2026
Purpose: Checking package stack compatibility.
Outcome: Claude running its own scratch project with different package versions. Using TS v.6 instead of 7. Discovering need to update local Node.js version.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 28.11.2026
Purpose: Setting up config files for dependencies.
Outcome: Explaining concepts of different config options across the selected package stack.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 28.11.2026
Purpose: Line ending formatting warnings.
Outcome Explaining concept of LF and CRLF conversions (CRLF for my local OS, Windows). Adding gitAttributes to standardize formatting.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 02.12.2026
Purpose: Method for coloring SVGs
Outcome: Insertion of SVG as markup with ?raw at end of import path and innerHTML. This made it possible to color the SVG with CSS property fill.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 02.12.2026
Purpose: Sass deprecation warnings in terminal.
Outcome: Changing @use path from relative for Bootstrap in main.scss to silence warnings.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 07.12.2026
Purpose: Debugging toggle functionality combined with innerHTML injection depending on state for logged in status.
Outcome: Moving togglers to match function scope

Tool used: Google Search automatic AI result
Date: 08.12.2026
Purpose: Need for scroll down to grid section when clicking buttons on profile page. Search: "how to add scroll to button click javascript".
Outcome: Adding .scrollIntoView({ behavior: 'smooth' }) to button eventlisteners with grid container as target.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 08.12.2026
Purpose: White gap between banner image container and image at the corners with border and same radius.
Outcome: Learning that Sass calculates borders differently. Adding - 2px after border radius variable.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 09.12.2026
Purpose: Debugging error with profile variable not being defined before used with profileData variable for edit profile/modal.
Outcome: Moving the declaration inside the render function, I had placed it in the main function by mistake.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 09.12.2026
Purpose: Toast notification sitting behind blur of modal. No z-index would lift it above.
Outcome: Recieving syntax for dialog[open] class for toast to target if dialog was present.

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 10.12.2026
Purpose: Converting date and time from form into correct format before sending to API.
Outcome: Learning about and using .toISOString() instead of just String().

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 10.12.2026
Purpose: Converting date and time from when bids were created at.
Outcome: Learning about and using toLocaleString();

Tool used: Claude AI, Opus 5.5, Anthropic
Date: 10.12.2026
Purpose: Creating list dot without creating and importing an SVG to the project. Adding list-style property didn’t seem to apply.
Outcome: Learned about the content property, and how setting the value as an empty string would form a box. Adding enough border-radius would make this a circle. Proceeded to apply this new knowledge to create the slashes between the listing tags.
