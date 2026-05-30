import './MostSearched.css'

const mostSearchedCars = [
  {
    title: 'Maruti Suzuki Baleno',
    subtitle: 'Premium Hatchback',
    price: '₹6.5 Lakh*',
    image:
      'https://tse4.mm.bing.net/th/id/OIP.hQtvOaKwDlrGKap7uoSbfQHaE8?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    title: 'Hyundai Creta',
    subtitle: 'Compact SUV',
    price: '₹11.2 Lakh*',
    image:
      'https://tse1.mm.bing.net/th/id/OIP.SrmSWvwKTVrZ6-YxunRBvAHaE8?r=0&cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  {
    title: 'Tata Nexon',
    subtitle: 'Electric SUV',
    price: '₹15.9 Lakh*',
    image:
      'https://gaadiwaadi.com/wp-content/uploads/2025/01/2025-tata-nexon1-1280x720.jpg',
  },
  {
    title: 'Honda City',
    subtitle: 'Premium Sedan',
    price: '₹11.8 Lakh*',
    image:
         'https://dam.alfuttaim.com/dx/api/dam/v1/collections/1102227b-41f6-468a-93a0-85e3d7d718a6/items/1022d1f7-74a5-4277-ae3b-ab6d9af7a2a3/renditions/9395b560-55ef-4d4f-bf60-a04c0699f1a0?binary=true',
  },
]

function MostSearched() {
  return (
    <section className="most-searched-section" id="most-searched-section">
      <div className="section-header">
        <h2>Most Searched Cars</h2>
      </div>

      <div className="search-cards">
        {mostSearchedCars.map((car, index) => (
          <article className="search-card" key={index}>
            <img src={car.image} alt={car.title} className="search-card-image" />
            <div className="search-card-body">
              <div className="search-card-info">
                <h3>{car.title}</h3>
                <p>{car.subtitle}</p>
              </div>
              <div className="search-card-footer">
                <span className="search-card-price">{car.price}</span>
                <button className="search-card-button">View Offers</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MostSearched
