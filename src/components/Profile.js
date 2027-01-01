import Page from './Page'

const skills = [
  { title: 'Data Science', items: ['Data Processing & Analysis', 'Data Visualization'] },
  {
    title: 'Artificial Intelligence',
    items: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Sentiment Analysis'],
  },
  { title: 'Programming & Tools', items: ['Python, Django', 'JavaScript, React', 'HTML, CSS, PHP', 'MySQL', 'C#, Unity'] },
]

function Profile() {
  return (
    <Page>
      <div className="grid gap-8 md:grid-cols-[18rem_1fr] items-start">
        <img
          src="https://pbs.twimg.com/profile_images/1731894869055143936/Vj6CCfH8_400x400.jpg"
          alt="Ahmad Fadhil N"
          width="400"
          height="400"
          className="rounded-2xl shadow-xl w-56 md:w-full h-auto mx-auto"
        />
        <div>
          <h1 className="text-4xl mb-4">About Me!</h1>
          <p className="leading-relaxed">
            I hold a Ph.D. in Computer Science with a specialization in Data Science, Machine Learning, and Deep
            Learning, as well as Artificial Intelligence. Throughout my academic journey, I extensively employed Python
            for my dissertation, leveraging it in conjunction with data visualization libraries. My enthusiasm lies in
            exploring deeper into areas such as big data, data analysis, and data science, how it works within the
            realms of business and industries. Moreover, I am eager to translate my expertise from academia into
            practical solutions in the non-academic area. Alongside these pursuits, I nurture a strong interest in
            Front-end Web Development.
          </p>
          <h2 className="text-2xl mt-8 mb-4">Skill Highlights</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ title, items }) => (
              <div key={title}>
                <h3 className="font-bold mb-2">{title}</h3>
                <ul className="list-disc list-inside text-sm space-y-1">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

export default Profile
