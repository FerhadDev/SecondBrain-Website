---
project_id: redactor
title: Redactor
type: project
visibility: public
cover: brain/Projects/Team/Attachments/Pasted image 20261204165656.png
category: Team
engine: Unity
genre: Decision-Based / Political Simulation
studio: Hyper arc
status: development stopped
platform: PC
---

# Redactor

## Overview

Redactor focuses on examining books and making publication decisions under government rules.

- Genre: Decision-Based / Political Simulation.
- Perspective: Top-down.
- Mode: Single-player.
- Intended player experience: The project explores decision-making, resource management, and the consequences of player actions.
- An old, dystopian country with harsh rules; a worker suffering under fear and restrictions. Strict regulations, darkness, hopelessness.

## Gameplay

Players evaluate incoming books and make decisions that affect the game world.

- Player role and objective: The player is an editor; they must check all the books and accept the correct ones that comply with the rules.
- Core loop: Take the book, check the book, make a decision, stamp the book.
- Main mechanics and rules: Book inspection, publication decisions under government rules, and stamping interactions are documented.
- In the revised design, books arrive from literary guilds. You examine the content to identify the genre, match the book to a publisher, and check whether government rules allow you to send it there. A book can be a good fit for a publisher and still be restricted by law. Mistakes can affect your finances and your standing as an editor. In the earlier design, you checked the author’s passport against the submission details, then stamped the book to approve or deny publication. Those decisions affected relations between the state and the public. Newspaper assignments offered a resource trade-off: you could take a job for money when funds were low or choose one that improved a relationship.
- Progression and consequences: A literary guild sends a book to your desk, you inspect its content, and you choose a publisher based on the book’s genre and the government rules in force. Sending a book to the wrong publisher or breaking a rule can hurt your finances, damage your standing as an editor, and affect public stability. In the earlier design, you stamped each book to approve or deny publication. Each decision immediately affected relations between the state and the public. Between submissions, you could take newspaper assignments to earn money or improve a relationship, depending on which you needed more.
- Success/failure: you succeed on each submission by identifying the book’s genre and sending it to a publisher that both fits the book and is permitted under current government rules. Sending it to the wrong publisher or violating a rule counts as a mistake. Over time, those mistakes can hurt your finances, put your career at risk, and affect public stability. The available project notes leave the ending open. They describe the consequences of poor decisions, but give no specific threshold for losing your job, running out of money, or completing the game.

## Setting and story

The documented premise involves examining books and making publication decisions under government rules.

- World and period: A fictional authoritarian country in the mid-19th century.
- Story and characters: You play an editor who decides where books can be published under government restrictions. Literary guilds submit books, publishers receive them, and the government sets the rules. No individual characters are named in the available notes.
- Direction at the end of development: The latest design focused on matching books to publishers by genre. The earlier concept focused on censorship: you approved or rejected books, affecting relations between the state and the public.

## Project facts

- Studio: Hyper arc.
- Development period: 2025 through the first part of 2026. Exact months are unknown.
- Target platform: PC, with Steam as the intended distribution platform.
- Engine: Unity.
- Engine version and important tools: I used Unity 6 and C#, with DOTween for animation, Unity Splines for movement, and Timeline for cutscenes.
- Current status: Development stopped. Release and completion are not confirmed.
- Latest documented milestone: Presentation at Gamepons Compass III Demo Day on December 25, 2025; this is not confirmed as the last milestone.
- Last development milestone: We later revised the publisher-routing gameplay. The final playable milestone is undocumented.
- Build availability: See Links and credits.

### Team credits

- Fərhad Zamanov — Game Designer and Game Developer Team Lead.
- Murad — Game Developer Team Lead.
- Nigar — Artist.

## My contributions

I worked on the book inspection interface and stamping interactions.

### Game design

- Confirmed credit: Game Designer.
- I worked on book inspection, passport and submission checks, approval and denial stamps, and book dragging and placement. I also helped design how genre and government rules guide the choice of publisher.

### Programming

- Confirmed work: Book inspection interface and stamping interactions.
- I built the book inspection interface, approval and denial stamps, and book dragging and placement. Murad also worked on programming, and Nigar created the artwork. Murad’s individual features are undocumented.

### Leadership

- Confirmed credit: Game Developer Team Lead; Murad also held this credit.
- Murad and I co-led the project. My role covered game design and development, and Murad’s covered development. The exact split of planning and task assignments is undocumented.

## Technical highlights

### Book inspection interface

- Purpose: Support examining incoming books for publication decisions.
- My implementation: I linked the author’s passport to the submission overview so players could compare names, IDs, and dates before stamping a decision. In the revised design, the interface showed each book’s genres and ratings to help players choose a publisher.
- Tools: Unity is confirmed at project level; system-specific tools are unspecified.
- Concrete example: When an author was selected, both panels loaded that author’s records. The player could compare them and spot a mismatch, such as a different ID number.

### Stamping interactions

- Purpose: In the original design, stamping approved or denied publication. That decision affected relations between the government and the public.
- My implementation: I worked on stamping interactions; specific implementation details are not documented.
- Tools: Unity is confirmed at project level; system-specific tools are unspecified.

## Results and showcases

We presented Redactor on December 25, 2025 at Gamepons Compass III Demo Day.

This documents a team showcase appearance. No award is documented.

- Event reference: [Gamepons Compass III Demo Day — Project Showcase](brain/Achievements/Gamepons%20Compass%20III%20Demo%20Day%20-%20Project%20Showcase.md).

## Media

- Screenshots:
![305](brain/Projects/Team/Attachments/Pasted%20image%2020261204165656.png)![301](brain/Projects/Team/Attachments/Pasted%20image%2020261204165742.png)![Pasted image 20261204165954.png](brain/Projects/Team/Attachments/Pasted%20image%2020261204165954.png)
- Gameplay video:
![1204 1.mp4](brain/Projects/Team/Attachments/1204%201.mp4)
- System demonstrations: [TO FILL: Are there shareable demonstrations of book inspection or stamping, with captions identifying my contribution?]

## Links and credits

“Not available” or “not shareable” are valid answers for the availability prompts below.

- Build/demo: [TO FILL: Is a build or demo available, and can it be shared publicly?]
- Repository: [TO FILL: Is a repository available, and what access can be shared publicly?]
- Presentation/event evidence: [TO FILL: Is there a shareable presentation, event listing, photo, or recording supporting the showcase?]

### Related public notes

- [Gameplay UI](brain/Skills/Gameplay%20UI.md)
- [Interaction systems](brain/Skills/Interaction%20Systems.md)
- [About Me](brain/About-Me.md)

Source: User-provided details in [About Me](brain/About-Me.md), [Skills](brain/Skills.md), and [Achievements](brain/Achievements.md), plus user-confirmed studio, team, development period, target platform, intended distribution, and status.

## Information still needed

- [ ] What was playable in the final build, and what was the last playable milestone?
- [ ] Did the revised core loop retain stamping, and were overall success/failure conditions defined before development stopped?
- [ ] Which tools and implementation details can be attributed to my inspection and stamping work, and what concrete example demonstrates stamping?
- [ ] What was my individual leadership responsibility within the shared team-lead role?
- [ ] What real challenge, approach, and observed result can I describe?
- [ ] Why did the design change, and what feedback or observations informed it?
- [ ] What do the screenshots and video show, and which parts demonstrate my contribution?
- [ ] Is a build/demo available and publicly shareable, or unavailable/not shareable?
