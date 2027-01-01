import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component'
import NewsItem from './NewsItem'
import Spinner from './Spinner'
import { capitalizeFirstLetter } from '../categories'

// Cuts long text short and adds "..." only when something was cut off.
const shorten = (text, max) => {
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max).trimEnd()}...` : text
}

const News = ({ country = 'in', category = 'general', pageSize = 12, apiKey, mode = 'light', setProgress = () => {} }) => {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalResults, setTotalResults] = useState(0)
  const [error, setError] = useState('')

  // Asks NewsAPI for one page of headlines. If anything goes wrong it throws an Error with a readable message.
  const loadPage = async (pageNumber) => {
    if (!apiKey) {
      throw new Error('No API key found. Add REACT_APP_NEWS_API to your .env file (see the README).')
    }
    const params = new URLSearchParams({ country, category, apiKey, page: pageNumber, pageSize })
    let response
    try {
      response = await fetch(`https://newsapi.org/v2/top-headlines?${params}`)
    } catch (e) {
      throw new Error('Could not reach NewsAPI. Check your internet connection.')
    }
    const data = await response.json().catch(() => ({}))
    if (data.status !== 'ok' || !Array.isArray(data.articles)) {
      throw new Error(data.message || 'NewsAPI did not send any articles.')
    }
    return data
  }

  useEffect(() => {
    let cancelled = false
    document.title = `News Now - ${capitalizeFirstLetter(category)}`

    const loadFirstPage = async () => {
      setProgress(10)
      try {
        const data = await loadPage(1)
        if (cancelled) return
        setProgress(70)
        setArticles(data.articles)
        setTotalResults(data.totalResults)
      } catch (e) {
        if (cancelled) return
        setError(e.message)
      }
      setLoading(false)
      setProgress(100)
    }

    loadFirstPage()
    return () => {
      cancelled = true
    }
    // App gives every category its own key, so this page is rebuilt when the category changes
    // and the request only has to run once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchMoreData = async () => {
    try {
      const data = await loadPage(page + 1)
      if (data.articles.length === 0) {
        setTotalResults(articles.length) // the list ended earlier than totalResults said
        return
      }
      setPage(page + 1)
      setArticles((current) => current.concat(data.articles))
      setTotalResults(data.totalResults)
    } catch (e) {
      // No more results (or the free plan's limit was reached): stop asking for more.
      setTotalResults(articles.length)
    }
  }

  return (
    <>
      <h1 className="text-center" style={{ margin: '30px 0px', marginTop: '90px' }}>
        News Now - Top Headlines: {capitalizeFirstLetter(category)}
      </h1>
      {loading && <Spinner />}

      {error && (
        <div className="container">
          <div className="alert alert-warning" role="alert">
            <strong>Could not load the news.</strong> {error}
          </div>
        </div>
      )}
      {!loading && !error && articles.length === 0 && (
        <p className="text-center">No headlines found for this category right now.</p>
      )}

      <InfiniteScroll
        dataLength={articles.length} // tells the component how many items are on screen
        next={fetchMoreData}
        hasMore={!error && articles.length < totalResults}
        loader={<Spinner />}
        endMessage={
          articles.length > 0 && <p className="text-center text-body-secondary my-4">You are all caught up.</p>
        }
      >
        <div className="container">
          <div className="row">
            {!loading &&
              articles.map((element, index) => (
                <div className="col-md-4 mb-4" key={`${element.url}-${index}`}>
                  <NewsItem
                    title={shorten(element.title, 60)}
                    description={shorten(element.description, 100)}
                    imageUrl={element.urlToImage}
                    newsUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source?.name}
                    mode={mode}
                  />
                </div>
              ))}
          </div>
        </div>
      </InfiniteScroll>
    </>
  )
}

News.propTypes = {
  country: PropTypes.string,
  category: PropTypes.string,
  pageSize: PropTypes.number,
  apiKey: PropTypes.string,
  mode: PropTypes.string,
  setProgress: PropTypes.func,
}

export default News
