import React from 'react'
import PropTypes from 'prop-types'

const PLACEHOLDER_IMAGE = `${process.env.PUBLIC_URL}/news-placeholder.svg`

// Shows "Dec 30, 2026". If the date is missing or broken we show nothing instead of "Invalid Date".
const formatDate = (value) => {
  const date = value ? new Date(value) : null
  if (!date || Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const NewsItem = ({ title, description, imageUrl, newsUrl, author, date, source, mode = 'light' }) => {
  const published = formatDate(date)

  // Many news sites block their pictures from other pages, so a broken picture becomes the placeholder.
  const useFallbackImage = (event) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = PLACEHOLDER_IMAGE
  }

  return (
    <div className="h-100">
      <div className="card h-100">
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            position: 'absolute',
            right: '0',
          }}
        >
          <span className="badge rounded-pill bg-danger" style={{ left: '80%', zIndex: '1' }}>
            {source}
          </span>
        </div>
        <img
          src={imageUrl || PLACEHOLDER_IMAGE}
          onError={useFallbackImage}
          className="card-img-top"
          style={{ height: '180px', objectFit: 'cover' }}
          alt=""
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <p className="card-text">
            <small className="text-body-secondary">
              By {author || 'Unknown'}
              {published && ` on ${published}`}
            </small>
          </p>
          <a
            href={newsUrl}
            rel="noopener noreferrer"
            target="_blank"
            className={`btn btn-sm btn-${mode === 'dark' ? 'light' : 'dark'} mt-auto align-self-start`}
          >
            Read more
          </a>
        </div>
      </div>
    </div>
  )
}

NewsItem.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  imageUrl: PropTypes.string,
  newsUrl: PropTypes.string,
  author: PropTypes.string,
  date: PropTypes.string,
  source: PropTypes.string,
  mode: PropTypes.string,
}

export default NewsItem
