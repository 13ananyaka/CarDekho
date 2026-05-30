import { useState } from 'react'
import './HeroSection.css'

function HeroSection() {
  const [carTab, setCarTab] = useState('new')
  const [filterType, setFilterType] = useState('budget')
  const [bodyType, setBodyType] = useState('luxury')
  const [activeStrip, setActiveStrip] = useState(0)

  const bodyTypes = ['Hatchback', 'Sedan', 'SUV', 'MUV', 'Luxury']

  const strips = [
    {
      label: 'MG Majestor\nLaunched',
      badge: 'LAUNCHED',
      title: 'MG Majestor',
      description: "The brand's new flagship SUV with striking styling.",
      image:
        'https://gaadiwaadi.com/wp-content/uploads/2025/01/MG-Majestor-1.jpg',
    },
    {
      label: 'Honda City Facelift\nLaunched',
      badge: 'LAUNCHED',
      title: 'Honda City Facelift',
      description: 'A refreshed premium sedan with modern design and tech.',
      image:
        'https://www.financialexpress.com/wp-content/uploads/2022/10/Honda-City-5th-Gen-1.jpg?w=1024',
    },
    {
      label: 'Honda ZR-V Unveiled',
      badge: 'UNVEILED',
      title: 'Honda ZR-V',
      description: 'A bold new crossover packed with driver-friendly features.',
      image:
        'https://dam.alfuttaim.com/dx/api/dam/v1/collections/1102227b-41f6-468a-93a0-85e3d7d718a6/items/1022d1f7-74a5-4277-ae3b-ab6d9af7a2a3/renditions/9395b560-55ef-4d4f-bf60-a04c0699f1a0?binary=true',
    },
  ]

  const activeCar = strips[activeStrip]

  return (
    <section className="hero-section" id="hero-section">
      <div className="hero-bg">
        <img
          src={activeCar.image}
          alt={activeCar.title}
          className="hero-bg-img"
          id="hero-bg-img"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        {/* Search Panel */}
        <div className="find-car-panel" id="find-car-panel">
          <h2 className="find-car-title">Find your right car</h2>

          <div className="car-type-tabs" id="car-type-tabs">
            <button
              className={`tab-btn ${carTab === 'new' ? 'active' : ''}`}
              id="tab-new-car"
              onClick={() => setCarTab('new')}
            >
              New Car
            </button>
            <button
              className={`tab-btn ${carTab === 'used' ? 'active' : ''}`}
              id="tab-used-car"
              onClick={() => setCarTab('used')}
            >
              Used Car
            </button>
          </div>

          {/* Filter Radios */}
          <div className="filter-radios" id="filter-radios">
            <label className="radio-label" id="radio-budget">
              <input
                type="radio"
                name="filterType"
                value="budget"
                checked={filterType === 'budget'}
                onChange={() => setFilterType('budget')}
              />
              <span className="radio-custom"></span>
              By Budget
            </label>
            <label className="radio-label" id="radio-brand">
              <input
                type="radio"
                name="filterType"
                value="brand"
                checked={filterType === 'brand'}
                onChange={() => setFilterType('brand')}
              />
              <span className="radio-custom"></span>
              By Brand
            </label>
          </div>

          {/* Budget Filter */}
          {filterType === 'budget' && (
            <div className="filter-section" id="budget-filter">
              <div className="body-type-options">
                {bodyTypes.map((type) => (
                  <button
                    type="button"
                    key={type}
                    className={`body-type-btn ${bodyType === type.toLowerCase() ? 'active' : ''}`}
                    onClick={() => setBodyType(type.toLowerCase())}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <select
                className="filter-select"
                id="body-type-select"
                value={bodyType}
                onChange={(e) => setBodyType(e.target.value)}
              >
                <option value="hatchback">Hatchback</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="muv">MUV</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
          )}

          {/* Brand Filter */}
          {filterType === 'brand' && (
            <div className="filter-section" id="brand-filter">
              <select className="filter-select" id="brand-select" defaultValue="">
                <option value="" disabled>Select Brand</option>
                <option value="maruti">Maruti Suzuki</option>
                <option value="hyundai">Hyundai</option>
                <option value="tata">Tata Motors</option>
                <option value="mahindra">Mahindra</option>
                <option value="honda">Honda</option>
                <option value="toyota">Toyota</option>
                <option value="mg">MG Motor</option>
              </select>
              <select className="filter-select" id="model-select" defaultValue="">
                <option value="" disabled>Select Model</option>
              </select>
            </div>
          )}

          <button className="search-btn" id="search-btn">
            Search
          </button>

          <a href="#" className="advanced-search-link" id="advanced-search-link">
            Advanced Search →
          </a>
        </div>

        {/* Hero Car Info */}
        <div className="hero-car-info" id="hero-car-info">
          <span className="launched-badge" id="launched-badge">{activeCar.badge}</span>
          <h1 className="hero-car-name" id="hero-car-name">{activeCar.title}</h1>
          <p className="hero-car-desc" id="hero-car-desc">
            {activeCar.description}
          </p>
          <button className="know-more-btn" id="know-more-btn">Know More</button>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="hero-bottom-strip" id="hero-bottom-strip">
        {strips.map((s, i) => (
          <div
            className={`strip-item ${activeStrip === i ? 'active' : ''}`}
            id={`strip-item-${i + 1}`}
            key={i}
            onClick={() => setActiveStrip(i)}
          >
            <span style={{ whiteSpace: 'pre-line' }}>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HeroSection
