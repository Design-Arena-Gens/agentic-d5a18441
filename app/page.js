'use client';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      {/* Header */}
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '1.5rem 2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <h1 style={{ margin: 0, color: '#333', fontSize: '2rem', fontWeight: 'bold' }}>
            Aditya Real Estate
          </h1>
          <a href="tel:9828484565" style={{
            background: '#667eea',
            color: 'white',
            padding: '0.75rem 1.5rem',
            textDecoration: 'none',
            borderRadius: '8px',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}>
            📞 Call Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ padding: '4rem 2rem', textAlign: 'center', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
            Your Trusted Real Estate Partner
          </h2>
          <p style={{ fontSize: '1.5rem', marginBottom: '2rem', textShadow: '1px 1px 2px rgba(0,0,0,0.3)' }}>
            Premium Properties in Chittorgarh
          </p>
          <div style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', padding: '2rem', borderRadius: '15px', display: 'inline-block' }}>
            <p style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>📍 Chamti Kheda Road, Chittorgarh</p>
            <p style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>👤 Manish Goswami</p>
            <p style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>📱 9828484565</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={{ padding: '4rem 2rem', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem', color: '#333' }}>
            Our Services
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🏠', title: 'Residential Properties', desc: 'Find your dream home from our curated selection of residential properties' },
              { icon: '🏢', title: 'Commercial Spaces', desc: 'Prime commercial locations for your business needs' },
              { icon: '🌾', title: 'Agricultural Land', desc: 'Quality agricultural land with proper documentation' },
              { icon: '💼', title: 'Property Consultation', desc: 'Expert advice on buying, selling, and investing in real estate' },
              { icon: '📋', title: 'Legal Assistance', desc: 'Complete legal documentation and registration support' },
              { icon: '🤝', title: 'Property Management', desc: 'Professional property management services' }
            ].map((service, idx) => (
              <div key={idx} style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center',
                color: 'white',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s',
                cursor: 'pointer'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{service.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                <p style={{ lineHeight: '1.6' }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '4rem 2rem', background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
            Why Choose Aditya Real Estate?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '⭐', title: 'Trusted Service', desc: 'Years of experience in Chittorgarh real estate market' },
              { icon: '💯', title: 'Best Deals', desc: 'Competitive prices and best property deals' },
              { icon: '🎯', title: 'Expert Guidance', desc: 'Professional consultation at every step' },
              { icon: '📞', title: '24/7 Support', desc: 'Always available to assist you' }
            ].map((item, idx) => (
              <div key={idx} style={{
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={{ padding: '4rem 2rem', background: 'white' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#333' }}>
            Get In Touch
          </h2>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '3rem',
            borderRadius: '20px',
            color: 'white',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Contact Information</h3>
            <div style={{ fontSize: '1.2rem', lineHeight: '2' }}>
              <p><strong>Contact Person:</strong> Manish Goswami</p>
              <p><strong>Phone:</strong> <a href="tel:9828484565" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>9828484565</a></p>
              <p><strong>Address:</strong> Chamti Kheda Road, Chittorgarh, Rajasthan</p>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <a href="tel:9828484565" style={{
                display: 'inline-block',
                background: 'white',
                color: '#667eea',
                padding: '1rem 3rem',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s'
              }}>
                📞 Call Us Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#333',
        color: 'white',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, fontSize: '1.1rem' }}>
          © 2024 Aditya Real Estate. All rights reserved.
        </p>
        <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>
          Chamti Kheda Road, Chittorgarh | Contact: Manish Goswami - 9828484565
        </p>
      </footer>
    </div>
  );
}
