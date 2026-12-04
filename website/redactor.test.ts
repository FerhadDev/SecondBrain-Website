import { test } from "node:test"
import assert from "node:assert/strict"
import render from "preact-render-to-string"
import { VFile } from "vfile"
import type { Root } from "hast"
import { Redactor } from "./project-themes/Redactor"
import { projectTheme } from "./project-themes"
import type { ProjectThemeProps } from "./project-themes/media"
import { preparePublicPresentation } from "./public-presentation"

const el = (tagName: string, text: string): any => ({ type: "element", tagName, properties: {}, children: [{ type: "text", value: text }] })
const list = (...text: string[]): any => ({ type: "element", tagName: "ul", properties: {}, children: text.map((s) => el("li", s)) })
const props = (): ProjectThemeProps => ({ root: "../../..", ctx: { allFiles: ["content/brain/Projects/Team/desk.png", "content/brain/Projects/Team/clip.mp4"] },
  fileData: { slug: "brain/projects/team/redactor", frontmatter: { title: "Redactor", visibility: "public", type: "project", project_id: "redactor", studio: "Hyper arc", engine: "Unity", status: "development stopped", cover: "brain/Projects/Team/desk.png", screenshots: ["brain/Projects/Team/desk.png"], videos: ["brain/Projects/Team/clip.mp4"] },
    htmlAst: { type: "root", children: [el("h2", "Overview"), el("p", "Inspect books under government rules."),
      el("h2", "Gameplay"), list("Core loop: Take, check, decide, stamp.", "In the revised design, route books by genre. In the earlier design, approve or deny publication."),
      el("h3", "Book inspection interface"), list("My implementation: Linked passport and submission records.", "Concrete example: Compare ID numbers."),
      el("h3", "Stamping interactions"), list("Purpose: Earlier approval and denial decisions."),
      el("h3", "Game design"), list("I helped design publisher matching."), el("h3", "Programming"), list("I built book inspection and stamping."),
      el("h3", "Leadership"), list("Murad and I co-led the project."), el("h2", "Project facts"), list("Current status: Development stopped. Release is unconfirmed.", "Target platform: PC; Steam intended."),
    ] } },
}) as unknown as ProjectThemeProps

test("Redactor uses public facts, separates design iterations and retains approved native media", () => {
  const p = props(), html = render(Redactor(p))
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
  for (const s of ["Book Inspection &amp; Routing", "Earlier documented loop", "Revised publisher-routing design", "Linked passport", "Murad and I co-led", "controls", "poster=", "Steam intended"])
    assert(html.includes(s), s)
  assert(!html.includes("Lessons Learned") && !html.includes("TO FILL"))
  assert(!html.includes('href="https://store.steampowered.com'))
  assert.equal(projectTheme(p.fileData)?.Component, Redactor)
  assert.equal(projectTheme({ ...p.fileData, frontmatter: { ...p.fileData.frontmatter, visibility: "private" } } as any), undefined)
  p.ctx.allFiles = []
  const empty = render(Redactor(p))
  assert(!empty.includes("<img") && !empty.includes("<video"))
})

test("Redactor authoring prompts are absent from rendered HTML and search without removing public facts/media", () => {
  const file = new VFile()
  file.data.frontmatter = { title: "Redactor", visibility: "public", project_id: "redactor", type: "project" }
  const image: any = { type: "element", tagName: "img", properties: { src: "desk.png" }, children: [] }
  const tree: Root = { type: "root", children: [el("h2", "Overview"), el("p", "Confirmed public premise."), list("Build: [TO FILL: link]", "Studio: Hyper arc."), image, el("h2", "Information still needed"), list("Unfinished authoring question.")] }
  preparePublicPresentation(tree, file)
  assert(!JSON.stringify(tree).includes("TO FILL") && !JSON.stringify(tree).includes("Unfinished authoring"))
  assert(!file.data.text?.includes("Information still needed"))
  assert(file.data.text?.includes("Confirmed public premise") && file.data.text.includes("Studio: Hyper arc"))
  assert(tree.children.includes(image))
})
