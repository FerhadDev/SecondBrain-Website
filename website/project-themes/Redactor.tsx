import { approvedMedia, type ProjectThemeProps } from "./media"
import { documentedSection, labeledValue } from "./content"
import { ProjectVideo } from "./CourtMedia"

export function Redactor(props: ProjectThemeProps) {
  const fm = props.fileData.frontmatter as Record<string, unknown>
  const read = (heading: RegExp) => documentedSection(props.fileData, heading)
  const media = approvedMedia(props), hero = media.cover || media.images[0]
  const overview = read(/^Overview$/i), game = read(/^Gameplay$/i)
  const setting = read(/^Setting and story$/i), facts = read(/^Project facts$/i)
  const inspection = read(/^Book inspection interface$/i), stamping = read(/^Stamping interactions$/i)
  const revised = game.items.find((s) => s.startsWith("In the revised design,")) ?? ""
  const split = revised.indexOf(" In the earlier design,")
  const latest = split >= 0 ? revised.slice(0, split) : revised
  const earlier = split >= 0 ? revised.slice(split + 1) : ""
  const lessons = read(/^Lessons learned$/i)
  const valid = (s: string) => !/\[TO FILL:|^To be documented\.?$/i.test(s)
  const sections = [
    ...(overview.paragraphs.length ? [["overview", "Game Overview"]] : []),
    ...(game.items.length ? [["loop", "Core Gameplay Loop"]] : []),
    ...(inspection.items.length || latest ? [["inspection", "Book Inspection & Routing"]] : []),
    ...(stamping.items.length ? [["stamping", "Stamping / Decision System"]] : []),
    ["contributions", "My Contributions"], ["development", "Development & Technologies"],
    ...(media.images.length || media.videos.length ? [["gallery", "Screenshot Gallery"]] : []),
    ...(lessons.paragraphs.some(valid) || lessons.items.some(valid) ? [["lessons", "Lessons Learned"]] : []),
  ]
  const items = (values: string[]) => <ul>{values.filter(valid).map((s) => <li key={s}>{s}</li>)}</ul>
  return <article class="redactor" aria-labelledby="redactor-title">
    <div class="redactor-topline"><a href={`${props.root}/projects`}>← All projects</a><span>{String(fm.studio ?? "")}</span></div>
    <header class="redactor-hero">
      <div class="redactor-heading">
        <p class="redactor-kicker">PROJECT DOSSIER / {String(fm.genre ?? "")}</p>
        <h1 id="redactor-title">{String(fm.title)}</h1>
        <p>{overview.paragraphs[0]}</p>
        <div class="redactor-labels">{[fm.engine, fm.platform, fm.status].filter(Boolean).map((s) => <span key={String(s)}>{String(s)}</span>)}</div>
        <a class="redactor-button" href="#redactor-inspection">Open the case file ↓</a>
      </div>
      {hero && <figure class="redactor-hero-art"><a href={hero} target="_blank" rel="noopener noreferrer" aria-label="View Redactor main gameplay screenshot at full size">
        <img src={hero} alt="Redactor pixel-art editor's desk with books, stamps, paperwork and office equipment" loading="eager" decoding="async" />
      </a><figcaption>THE EDITOR’S DESK / Original project screenshot</figcaption></figure>}
    </header>
    <nav class="redactor-section-nav" aria-label="Redactor sections">{sections.map(([id, title]) => <a key={id} href={`#redactor-${id}`}>{title}</a>)}</nav>
    {overview.paragraphs.length > 0 && <section class="redactor-paper" id="redactor-overview"><p class="redactor-kicker">01 / THE ASSIGNMENT</p><h2>Game Overview</h2>
      <p>{labeledValue(setting.items, "World and period")}</p>
      <p>{labeledValue(setting.items, "Story and characters")}</p>
      <p class="redactor-note">{labeledValue(facts.items, "Current status")}</p>
    </section>}
    {game.items.length > 0 && <section class="redactor-file" id="redactor-loop"><p class="redactor-kicker">02 / PROCESSING A SUBMISSION</p><h2>Core Gameplay Loop</h2>
      <p>{game.paragraphs[0]}</p>
      <div class="redactor-iteration"><h3>Earlier documented loop</h3><p>{labeledValue(game.items, "Core loop")}</p></div>
      {latest && <div class="redactor-iteration"><h3>Revised publisher-routing design</h3><p>{latest}</p></div>}
      <p class="redactor-note">{labeledValue(facts.items, "Last development milestone")}</p>
    </section>}
    {(inspection.items.length > 0 || latest) && <section class="redactor-paper" id="redactor-inspection"><p class="redactor-kicker">03 / INSPECTION FILE</p><h2>Book Inspection &amp; Routing</h2>
      <p>{labeledValue(inspection.items, "My implementation")}</p>
      <p>{labeledValue(inspection.items, "Concrete example")}</p>
      <p class="redactor-note">Publisher fit and legal permission are separate checks in the revised design. The final playable milestone is undocumented.</p>
    </section>}
    {stamping.items.length > 0 && <section class="redactor-file" id="redactor-stamping"><p class="redactor-kicker">04 / DECISION RECORD</p><h2>Stamping / Decision System</h2>
      <p>{labeledValue(stamping.items, "Purpose")}</p><p>{earlier}</p>
      <p class="redactor-note">{labeledValue(stamping.items, "My implementation")}</p>
    </section>}
    <section class="redactor-paper" id="redactor-contributions"><p class="redactor-kicker">05 / PERSONAL RECORD</p><h2>My Contributions</h2>
      <div class="redactor-contribution-grid">{[[/^Game design$/i, "Game design"], [/^Programming$/i, "Programming"], [/^Leadership$/i, "Shared leadership"]].map(([pattern, title]) => {
        const detail = read(pattern as RegExp)
        return detail.items.length > 0 && <div key={String(title)}><h3>{String(title)}</h3>{items(detail.items)}</div>
      })}</div>
    </section>
    <section class="redactor-file" id="redactor-development"><p class="redactor-kicker">06 / DEVELOPMENT RECORD</p><h2>Development &amp; Technologies</h2>
      {items(facts.items.filter((s) => /^(Development period|Target platform|Engine version and important tools|Current status):/i.test(s)))}
      <h3>Team credits</h3>{items(read(/^Team credits$/i).items)}
      <h3>Showcase</h3>{read(/^Results and showcases$/i).paragraphs.filter(valid).map((s) => <p key={s}>{s}</p>)}
    </section>
    {(media.images.length > 0 || media.videos.length > 0) && <section class="redactor-file" id="redactor-gallery"><p class="redactor-kicker">07 / VISUAL EVIDENCE</p><h2>Screenshot Gallery</h2>
      <div class="redactor-gallery">{media.images.map((src, i) => <figure key={src}><a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open Redactor screenshot ${i + 1} at original size`}>
        <img src={src} alt={`Redactor office screenshot ${i + 1}`} loading="lazy" decoding="async" />
      </a><figcaption>Exhibit {String(i + 1).padStart(2, "0")} <span>View original ↗</span></figcaption></figure>)}</div>
      {media.videos.map((src) => <div class="redactor-video" key={src} role="group" aria-label="Redactor project gameplay video"><h3>Gameplay footage</h3><ProjectVideo src={src} poster={hero} /><p class="redactor-note">Project footage; individual contribution attribution is not documented.</p><a href={src} target="_blank" rel="noopener noreferrer">Open original video ↗</a></div>)}
    </section>}
    {(lessons.paragraphs.some(valid) || lessons.items.some(valid)) && <section class="redactor-paper" id="redactor-lessons"><h2>Lessons Learned</h2>{lessons.paragraphs.filter(valid).map((s) => <p key={s}>{s}</p>)}{items(lessons.items)}</section>}
    <footer class="redactor-topline"><span>Redactor / {String(fm.studio ?? "")}</span><a href={`${props.root}/projects`}>Return to projects →</a></footer>
  </article>
}
