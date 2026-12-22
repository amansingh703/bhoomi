import { Link } from 'react-router-dom';

function MultiCarousel() {
  const cardData = [
    { 
      title: 'Weather Guard', 
      description: 'Get real-time weather updates to protect your crops.',
      link: '/WeatherGuard',
      bgColor: '#ff6600',
      imgSrc: 'https://cdn-icons-png.flaticon.com/512/1163/1163657.png'
    },
    { 
      title: 'Market Tracker', 
      description: 'Check crop prices and find the best places to sell.',
      link: '/MarketTracker',
      bgColor: '#ff9a9e',
      imgSrc: 'https://cdn-icons-png.flaticon.com/512/2919/2919592.png'
    },
    { 
      title: 'Farmer & Supplier Connectivity', 
      description: 'Connect with suppliers for essential farm needs.',
      link: '/SupplierConnectivity',
      bgColor: '#ff758c',
      imgSrc: 'https://cdn-icons-png.flaticon.com/512/3043/3043801.png'
    },
    { 
      title: 'Gov Aid', 
      description: 'Get all the government schemes here.',
      link: '/GovAid',
      bgColor: '#ff7eb3',
      imgSrc: 'https://cdn-icons-png.flaticon.com/512/3043/3043801.png'
    },
    { 
      title: 'Farm Care', 
      description: 'Get expert help for crop-related problems.',
      link: '/Farmcare',
      bgColor: '#667eea',
      imgSrc: 'https://cdn-icons-png.flaticon.com/512/2331/2331948.png'
    }
  ];

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '40px' }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '40px',
        maxWidth: '1100px'
      }}>
        {cardData.map((item, index) => (
          <Link to={item.link} key={index} style={{ textDecoration: 'none' }}>
            <div style={{
              background: item.bgColor,
              borderRadius: '15px',
              padding: '20px',
              textAlign: 'center',
              color: 'white',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              width: '350px',
              height: '250px',
              transition: 'transform 0.3s ease-in-out'
            }}>
              <img src={item.imgSrc} alt={`${item.title} Icon`} style={{ width: '60px', marginBottom: '10px' }} />
              <h5 style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{item.title}</h5>
              <p style={{ fontSize: '1rem', margin: '10px 0 0', opacity: '0.9' }}>{item.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MultiCarousel;
