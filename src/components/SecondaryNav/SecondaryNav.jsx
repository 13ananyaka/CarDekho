import './SecondaryNav.css'

const navItems = [
  {
    label: 'NEW CARS',
    id: 'nav-new-cars',
    dropdown: ['Cars by Budget', 'Cars by Brand', 'Cars by Body Type', 'Upcoming Cars'],
  },
  {
    label: 'USED CARS',
    id: 'nav-used-cars',
    dropdown: ['Used Cars by City', 'Used Cars by Brand', 'Certified Used Cars'],
  },
  {
    label: 'NEWS & REVIEWS',
    id: 'nav-news',
    dropdown: ['Car News', 'Expert Reviews', 'User Reviews', 'Comparisons'],
  },
  {
    label: 'VIDEOS',
    id: 'nav-videos',
    dropdown: ['Latest Videos', 'Review Videos'],
  },
]

function SecondaryNav() {
  return (
    <nav className="secondary-nav" id="secondary-nav">
      <div className="secondary-nav-inner">
        <ul className="nav-links" id="nav-links">
          {navItems.map((item) => (
            <li className="nav-item has-dropdown" id={item.id} key={item.id}>
              <a href="#">
                {item.label} <i className="fas fa-chevron-down"></i>
              </a>
              <div className="dropdown-menu">
                {item.dropdown.map((sub) => (
                  <a href="#" key={sub}>{sub}</a>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="nav-city" id="nav-city">
          <i className="fas fa-location-dot"></i>
          <span>Select City</span>
          <i className="fas fa-chevron-down"></i>
        </div>
      </div>
    </nav>
  )
}

export default SecondaryNav
