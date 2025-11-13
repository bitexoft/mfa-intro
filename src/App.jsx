import { useState, useEffect, useMemo } from 'react'
import { Search, Menu, X } from 'lucide-react'
import { manualData, buildTableOfContents, buildSearchIndex } from './data/manualData.js'
import './index.css'

// Import Fuse.js for fuzzy search
import Fuse from 'fuse.js'

function App() {
  const [activeSection, setActiveSection] = useState('introduction')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [showLeftSidebar, setShowLeftSidebar] = useState(false)
  const [showRightSidebar, setShowRightSidebar] = useState(false)
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')

  // Build table of contents and search index
  const tableOfContents = useMemo(() => buildTableOfContents(), [])
  const searchIndex = useMemo(() => buildSearchIndex(), [])

  // Configure Fuse.js for fuzzy search
  const fuse = useMemo(() => new Fuse(searchIndex, {
    keys: [
      { name: 'title', weight: 0.4 },
      { name: 'content', weight: 0.6 }
    ],
    threshold: 0.4,
    includeScore: true,
    includeMatches: true,
    minMatchCharLength: 2,
    ignoreLocation: true
  }), [searchIndex])

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Perform search when debounced query changes
  useEffect(() => {
    if (debouncedSearchQuery.trim().length < 2) {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    const results = fuse.search(debouncedSearchQuery)
    const formattedResults = results
      .map(result => ({
        ...result.item,
        score: result.score || 0,
        matches: result.matches || []
      }))
      .slice(0, 10) // Limit to top 10 results

    setSearchResults(formattedResults)
    setShowSearchResults(true)
  }, [debouncedSearchQuery, fuse])

  // Handle scroll for active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('[id]')
      const scrollPosition = window.scrollY + 100

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle search result click
  const handleSearchResultClick = (result) => {
    const element = document.getElementById(result.id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setShowSearchResults(false)
      setSearchQuery('')
    }
  }

  // Handle TOC item click
  const handleTocClick = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      if (window.innerWidth <= 768) {
        setShowLeftSidebar(false)
      }
    }
  }

  // Highlight search terms in text
  const highlightText = (text, query) => {
    if (!query || !text) return text

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)

    return parts.map((part, index) => {
      if (regex.test(part)) {
        return <span key={index} className="highlight">{part}</span>
      }
      return part
    })
  }

  // Render content with proper section numbering
  const renderContent = () => {
    return manualData.sections.map(section => (
      <div key={section.id} id={section.id} className="section">
        <h1>{section.number}. {section.title}</h1>
        {section.content && (
          <div dangerouslySetInnerHTML={{ __html: section.content }} />
        )}
        
        {section.subsections && section.subsections.map(subsection => (
          <div key={subsection.id} id={subsection.id} className="subsection">
            <h2>{subsection.number}. {subsection.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: subsection.content }} />
          </div>
        ))}
      </div>
    ))
  }

  return (
    <div className="app-container">
      {/* Left Sidebar - Index */}
      <div className={`sidebar-left ${showLeftSidebar ? 'show' : ''}`}>
        <div className="index-section">
          <h2 className="index-title">📚 Manual Index</h2>
          <nav>
            {tableOfContents.map(item => (
              <div key={item.id} className={`toc-item ${item.level === 2 ? 'toc-nested' : ''}`}>
                <a
                  href={item.path}
                  className={`toc-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleTocClick(item.id)
                  }}
                  style={{ paddingLeft: item.level === 2 ? '16px' : '8px' }}
                >
                  {item.number}. {item.title}
                </a>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {/* Mobile Header */}
        <div className="mobile-header" style={{ 
          display: 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px',
          backgroundColor: 'var(--neutral-900)',
          borderBottom: '1px solid var(--neutral-700)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <button
            onClick={() => setShowLeftSidebar(!showLeftSidebar)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--neutral-100)',
              cursor: 'pointer',
              padding: '8px'
            }}
          >
            <Menu size={24} />
          </button>
          
          <h1 style={{ fontSize: '24px', margin: 0 }}>MFA Manual</h1>
          
          <button
            onClick={() => setShowRightSidebar(!showRightSidebar)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--neutral-100)',
              cursor: 'pointer',
              padding: '8px'
            }}
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="search-container">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search the manual... (fuzzy search enabled)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => debouncedSearchQuery && setShowSearchResults(true)}
            onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
          />
          
          {/* Search Results */}
          {showSearchResults && searchResults.length > 0 && (
            <div className="search-results">
              {searchResults.map((result, index) => (
                <div
                  key={result.id}
                  className="search-result-item"
                  onClick={() => handleSearchResultClick(result)}
                >
                  <div style={{ fontWeight: '600', color: 'var(--neutral-50)', marginBottom: '4px' }}>
                    {result.number}. {highlightText(result.title, searchQuery)}
                  </div>
                  <div style={{ fontSize: '14px', color: 'var(--neutral-400)' }}>
                    {highlightText(result.content.substring(0, 120) + '...', searchQuery)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="content">
          {renderContent()}
        </div>
      </main>

      {/* Right Sidebar - Table of Contents */}
      <div className={`sidebar-right ${showRightSidebar ? 'show' : ''}`}>
        <div className="toc-section">
          <h3 className="toc-title">📑 Table of Contents</h3>
          <nav>
            <ul className="toc-list">
              {tableOfContents.map(item => (
                <li key={item.id} className={`toc-item ${item.level === 2 ? 'toc-nested' : ''}`}>
                  <a
                    href={item.path}
                    className={`toc-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleTocClick(item.id)
                    }}
                  >
                    {item.number}. {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile Overlays */}
      {showLeftSidebar && (
        <div 
          className="mobile-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
            display: 'block'
          }}
          onClick={() => setShowLeftSidebar(false)}
        />
      )}

      {showRightSidebar && (
        <div 
          className="mobile-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
            display: 'block'
          }}
          onClick={() => setShowRightSidebar(false)}
        />
      )}
    </div>
  )
}

export default App