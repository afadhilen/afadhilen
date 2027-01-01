import Page from './Page'

const education = [
  {
    period: '2019 - 2023',
    title: 'Ph.D, Doctoral Degree',
    place: 'Universiti Kebangsaan Malaysia',
    detail: 'Thesis: Phishing Feature Embedding with Deep Learning for Phishing Email Classification',
  },
  {
    period: '2016 - 2018',
    title: 'M.Sc, Master Degree',
    place: 'President University',
    detail: 'Thesis: Auto Email Recommendation & Prediction using Machine Learning',
  },
  {
    period: '2012 - 2016',
    title: 'B.Sc, Bachelor Degree',
    place: 'President University',
    detail: 'Thesis: Hospital Information (Hospitalization) application using Web scraping Method',
  },
]

const experience = [
  { period: '2022 - Present', title: 'Front-End Developer', place: 'Team Project' },
  {
    period: '2022',
    title: 'Lecturer',
    place: 'Universitas Multimedia Nusantara',
    detail: 'Deep Learning, Data Modelling, Database Management System',
  },
  {
    period: '2021',
    title: 'Lecturer',
    place: 'Politeknik Kesehatan Jambi',
    detail: 'Sistem Informasi Lab & Database, Graphic Design (Web Design)',
  },
  { period: '2017', title: 'Human Resource Department on IT division', place: 'INASGOC, Jakarta' },
  { period: '2015', title: 'Software Developer Internship', place: 'Kreydle, Malaysia' },
]

function Timeline({ items }) {
  return (
    <ol className="border-l-2 border-primary ml-2">
      {items.map(({ period, title, place, detail }) => (
        <li key={`${period}-${place}`} className="relative pl-6 pb-8 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-base-100"
          />
          <p className="italic text-sm">{period}</p>
          <h3 className="text-lg font-black">{title}</h3>
          <p>{place}</p>
          {detail && <p className="text-sm mt-1">{detail}</p>}
        </li>
      ))}
    </ol>
  )
}

function Education() {
  return (
    <Page>
      <h1 className="text-4xl text-center mb-12">Education & Experience</h1>
      <div className="grid gap-12 md:grid-cols-2">
        <section>
          <h2 className="text-2xl mb-6">Education</h2>
          <Timeline items={education} />
        </section>
        <section>
          <h2 className="text-2xl mb-6">Experience</h2>
          <Timeline items={experience} />
        </section>
      </div>
    </Page>
  )
}

export default Education
