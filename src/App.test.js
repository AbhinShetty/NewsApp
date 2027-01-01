import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import NewsItem from './components/NewsItem'
import sample from './sampleOutput.json'

// A fake NewsAPI: it answers from the sample file and respects ?page= and ?pageSize=, so no internet is needed.
const fakeNewsApi = () =>
  jest.fn((url) => {
    const params = new URL(url).searchParams
    const page = Number(params.get('page'))
    const size = Number(params.get('pageSize'))
    const articles = sample.articles.slice((page - 1) * size, page * size)
    const body = { status: 'ok', totalResults: sample.articles.length, articles }
    return Promise.resolve({ ok: true, json: () => Promise.resolve(body) })
  })

const apiError = (message) =>
  jest.fn(() => Promise.resolve({ ok: false, json: () => Promise.resolve({ status: 'error', message }) }))

const openPage = (path) => window.history.pushState({}, '', path)

beforeEach(() => {
  process.env.REACT_APP_NEWS_API = 'test-key'
  document.documentElement.removeAttribute('data-bs-theme')
  openPage('/')
  global.fetch = fakeNewsApi()
})

test('shows the headlines once NewsAPI answers', async () => {
  render(<App />)
  const links = await screen.findAllByRole('link', { name: /read more/i })
  expect(links).toHaveLength(12) // one page
  expect(screen.getByText(/Aldi is buying 400 Winn-Dixie/)).toBeInTheDocument()
})

test('Read more links open the story in a new tab, safely', async () => {
  render(<App />)
  const [first] = await screen.findAllByRole('link', { name: /read more/i })
  expect(first).toHaveAttribute('href', sample.articles[0].url)
  expect(first).toHaveAttribute('target', '_blank')
  expect(first.getAttribute('rel')).toContain('noopener')
})

test('asks NewsAPI for the category in the address', async () => {
  openPage('/science')
  render(<App />)
  await screen.findAllByRole('link', { name: /read more/i })
  expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('category=science'))
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Science')
})

test('menu links go to the right page from any page', async () => {
  openPage('/business')
  render(<App />)
  await screen.findAllByRole('link', { name: /read more/i })
  const menu = screen.getByRole('navigation')
  userEvent.click(within(menu).getByRole('link', { name: 'Entertainment' }))
  expect(window.location.pathname).toBe('/entertainment')
  await screen.findAllByRole('link', { name: /read more/i })
  expect(global.fetch).toHaveBeenLastCalledWith(expect.stringContaining('category=entertainment'))
})

test('shows a clear message, not a blank page, when NewsAPI sends an error', async () => {
  global.fetch = apiError('Requests from the browser are not allowed on the Developer plan, except from localhost.')
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the news.')
  expect(screen.getByRole('alert')).toHaveTextContent('except from localhost')
  expect(screen.getByRole('link', { name: 'News Now' })).toBeInTheDocument() // the menu is still there
})

test('says what to do when there is no API key', async () => {
  delete process.env.REACT_APP_NEWS_API
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent('REACT_APP_NEWS_API')
  expect(global.fetch).not.toHaveBeenCalled()
})

test('the dark mode switch turns the whole page dark and back again', async () => {
  render(<App />)
  await screen.findAllByRole('link', { name: /read more/i })
  const menu = screen.getByRole('navigation')
  expect(menu).toHaveClass('navbar-light')
  userEvent.click(screen.getByRole('switch', { name: /darkmode/i }))
  expect(menu).toHaveClass('navbar-dark')
  expect(document.documentElement).toHaveAttribute('data-bs-theme', 'dark')
  expect(screen.getAllByRole('link', { name: /read more/i })[0]).toHaveClass('btn-light') // still visible on a dark card
  userEvent.click(screen.getByRole('switch', { name: /darkmode/i }))
  expect(document.documentElement).toHaveAttribute('data-bs-theme', 'light')
  expect(screen.getAllByRole('link', { name: /read more/i })[0]).toHaveClass('btn-dark')
})

test('a story without a picture or a date still looks fine', () => {
  const { container } = render(
    <NewsItem title="Title" description="Text" imageUrl={null} newsUrl="https://example.com/a" author={null} date={null} source="Example" />
  )
  expect(container.querySelector('img').getAttribute('src')).toContain('news-placeholder.svg')
  expect(screen.getByText('By Unknown')).toBeInTheDocument()
  expect(container).not.toHaveTextContent('Invalid Date')
})
