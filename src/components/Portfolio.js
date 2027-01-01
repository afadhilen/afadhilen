import Page from './Page'
import { articles, projects, publications, SELF } from './PortoData'

const sections = [
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'articles', label: 'Articles' },
]

function ExternalLink({ href, label, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  )
}

function ProjectCard({ title, desc, img, tech, live, code, note }) {
  return (
    <li className="card card-compact bg-base-200 shadow-xl">
      <figure className="aspect-[16/10] bg-base-300">
        {img ? (
          <img src={img} alt={`Screenshot of ${title}`} loading="lazy" className="w-full h-full object-cover object-top" />
        ) : (
          <span aria-hidden="true" className="text-3xl font-bold">
            {tech[0]}
          </span>
        )}
      </figure>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p>{desc}</p>
        <ul className="flex flex-wrap gap-2 my-2" aria-label="Built with">
          {tech.map((name) => (
            <li key={name} className="badge badge-outline">
              {name}
            </li>
          ))}
        </ul>
        <div className="card-actions justify-end items-center">
          {note && <span className="text-sm italic">{note}</span>}
          {code && (
            <ExternalLink href={code} label={`${title} source code`} className="btn btn-sm btn-outline">
              Code
            </ExternalLink>
          )}
          {live && (
            <ExternalLink href={live} label={`Visit ${title}`} className="btn btn-sm btn-primary">
              Visit
            </ExternalLink>
          )}
        </div>
      </div>
    </li>
  )
}

function Publication({ title, authors, venue, year, topic, summary, url }) {
  return (
    <li className="py-6 grid gap-2 sm:grid-cols-[5rem_1fr]">
      <div className="text-xl font-bold">{year}</div>
      <div>
        <h3 className="text-lg font-bold">
          <ExternalLink href={url} className="link link-hover">
            {title}
          </ExternalLink>
        </h3>
        <p className="text-sm mt-1">
          {authors.map((author, index) => (
            <span key={author}>
              {index > 0 && ', '}
              {SELF.includes(author) ? <strong className="underline">{author}</strong> : author}
            </span>
          ))}
        </p>
        <p className="text-sm italic mt-1">{venue}</p>
        <p className="mt-2">{summary}</p>
        <span className="badge badge-outline mt-3">{topic}</span>
      </div>
    </li>
  )
}

function ArticleCard({ title, desc, img, url }) {
  return (
    <li className="card card-compact bg-base-200 shadow-xl">
      <figure className="aspect-[16/10] bg-base-300">
        <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
      </figure>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p>{desc}</p>
        <div className="card-actions justify-end">
          <ExternalLink href={url} label={`Read ${title} on Medium`} className="btn btn-sm btn-primary">
            Read on Medium
          </ExternalLink>
        </div>
      </div>
    </li>
  )
}

function Portfolio() {
  return (
    <Page>
      <header className="text-center">
        <h1 className="text-4xl">My Works</h1>
        <p className="mt-2">Things I've built, researched and written.</p>
        <nav aria-label="Portfolio sections" className="flex flex-wrap justify-center gap-2 mt-6">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="btn btn-sm btn-outline">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="projects" className="scroll-mt-20 mt-12">
        <h2 className="text-2xl mb-6">Projects</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </ul>
      </section>

      <section id="publications" className="scroll-mt-20 mt-16">
        <h2 className="text-2xl mb-2">Publications</h2>
        <ul className="divide-y divide-base-300">
          {publications.map((publication) => (
            <Publication key={publication.title} {...publication} />
          ))}
        </ul>
      </section>

      <section id="articles" className="scroll-mt-20 mt-16">
        <h2 className="text-2xl mb-6">Articles</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.title} {...article} />
          ))}
        </ul>
      </section>
    </Page>
  )
}

export default Portfolio
