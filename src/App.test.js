import { render, screen, within } from '@testing-library/react'
import App from './App'
import { articles, projects, publications } from './components/PortoData'

beforeEach(() => {
  window.scrollTo = jest.fn()
  localStorage.clear()
})

function visit(path) {
  window.history.pushState({}, '', path)
  render(<App />)
}

test('landing page links to every section', () => {
  visit('/')
  const explore = within(screen.getByRole('navigation', { name: 'Explore' }))
  expect(explore.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/porto')
  expect(explore.getByRole('link', { name: 'Publications' })).toHaveAttribute('href', '/porto#publications')
})

test('portfolio lists every project, publication and article', () => {
  visit('/porto')
  const shown = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
  expect(shown).toEqual([...projects, ...publications, ...articles].map((item) => item.title))
})

test('hidden projects are not shown', () => {
  visit('/porto')
  expect(screen.getByRole('heading', { name: 'Bab Satu' })).toBeInTheDocument()
  expect(screen.queryByText('Terik JKT48')).not.toBeInTheDocument()
})

test('every publication credits me', () => {
  visit('/porto')
  expect(screen.getAllByText(/^Ahmad Fadhil N(aswir)?$/, { selector: 'strong' })).toHaveLength(publications.length)
})

test('theme choice is remembered', () => {
  localStorage.setItem('theme', 'retro')
  visit('/')
  expect(document.documentElement).toHaveAttribute('data-theme', 'retro')
})

test('unknown address shows the not found page', () => {
  visit('/nope')
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
})
