import './ElectricCars.css'

const electricCars = [
  {
    name: 'Maruti Suzuki e Vitara',
    subtitle: 'Electric SUV',
    price: '₹15.99 - 20.01 Lakh*',
    image:
      'https://acko-cms.ackoassets.com/Maruti_Suzuki_E_Vitara_b33dc3cfb1.jpg',
    badge: null,
  },
  {
    name: 'Tata Punch EV',
    subtitle: 'Electric SUV',
    price: '₹9.69 - 12.59 Lakh*',
    image:
      'https://imgd-ct.aeplcdn.com/1056x660/n/rw96qib_1909476.jpg?q=80',
    badge: null,
  },
  {
    name: 'Tata Tiago EV',
    subtitle: 'Electric Hatchback',
    price: '₹6.99 - 9.99 Lakh*',
    image:
      'https://tse1.mm.bing.net/th/id/OIF.e5iAPreeRCkHkmARkKrJBw?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
    badge: 'LAUNCHED ON : MAY 28, 2026',
  },
  {
    name: 'Mahindra BE 6',
    subtitle: 'Electric SUV',
    price: '₹18.90 - 28.49 Lakh*',
    image:
      'https://stimg.cardekho.com/images/car-images/930x620/Mahindra/BE-6/9263/1739254827715/221_Mahindra-BE-6e_Everest-White_ffffff.jpg?tr=w-898',
    badge: null,
  },
]

const upcomingCars = [
  {
    name: 'Renault Triber',
    subtitle: 'MPV',
    price: '₹5.81 - 8.69 Lakh*',
    launchDate: 'JUN 5, 2026',
    tag: 'New Variant',
    image:
      'https://thfvnext.bing.com/th/id/OIP.NJRskxAEY-2hadjrCe4MCwHaEK?r=0&o=7&cb=thfvnextfalconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Tata Tiago',
    subtitle: 'Hatchback',
    price: '₹4.70 - 8.55 Lakh*',
    launchDate: 'JUN 5, 2026',
    tag: 'New Variant',
    image:
      'https://images.overdrive.in/wp-content/odgallery/2022/08/63770_2022_Tata_Tiago-NRG_1.jpg',
  },
  {
    name: 'Skoda Superb 2026',
    subtitle: 'Premium Sedan',
    price: '₹50 Lakh*',
    launchDate: 'JUN 14, 2026',
    tag: 'Facelift',
    image:
      'https://tse2.mm.bing.net/th/id/OIP.KNRs29-vnu45V-CnU6FolwHaEF?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    name: 'Audi Q3 2026',
    subtitle: 'Premium SUV',
    price: '₹48 Lakh*',
    launchDate: 'JUN 15, 2026',
    tag: 'Facelift',
    image:
      'https://tse3.mm.bing.net/th/id/OIP.PCKiGrUflepzKqTevOezsQHaFj?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
]

function ElectricCars() {
  return (
    <>
      <section className="electric-cars-section" id="electric-cars-section">
      <div className="section-header">
        <h2>Electric Cars</h2>
        <p>Explore top EV picks for a greener drive.</p>
      </div>

      <div className="electric-cards">
        {electricCars.map((car, index) => (
          <article className="electric-card" key={index}>
            <div className="electric-card-image-wrap">
              {car.badge && <span className="electric-card-badge">{car.badge}</span>}
              <img src={car.image} alt={car.name} className="electric-card-image" />
            </div>
            <div className="electric-card-body">
              <div className="electric-card-info">
                <h3>{car.name}</h3>
                <p>{car.subtitle}</p>
              </div>
              <div className="electric-card-footer">
                <span className="electric-price">{car.price}</span>
                <button className="electric-card-button">View May Offers</button>
              </div>
            </div>
          </article>
        ))}
      </div>
      </section>
      <section className="upcoming-cars-section" id="upcoming-cars-section">
        <div className="section-header">
          <h2>Upcoming cars</h2>
          <p>Discover the latest launches expected soon.</p>
        </div>

        <div className="upcoming-cards">
          {upcomingCars.map((car, index) => (
            <article className="upcoming-card" key={index}>
              <div className="upcoming-card-image-wrap">
                <span className="upcoming-card-badge">
                  EXPECTED LAUNCH : {car.launchDate}
                </span>
                <img src={car.image} alt={car.name} className="upcoming-card-image" />
                <span className={`upcoming-card-pill ${car.tag === 'Facelift' ? 'pill-facelift' : ''}`}>
                  {car.tag}
                </span>
              </div>
              <div className="upcoming-card-body">
                <div className="upcoming-card-info">
                  <h3>{car.name}</h3>
                  <p>{car.subtitle}</p>
                </div>
                <div className="upcoming-card-footer">
                  <span className="upcoming-price">{car.price}</span>
                  <span className="upcoming-estimated">Estimated</span>
                </div>
                <button className="upcoming-card-button">Alert Me When Launched</button>
              </div>
            </article>
          ))}
        </div>

        <a href="#" className="view-all-link">
          View All Upcoming Cars <span>→</span>
        </a>
      </section>
    </>
  )
}

export default ElectricCars
