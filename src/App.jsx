const HOSPITAL = {
  name: 'श्रयम हॉस्पिटल',
  tagline: 'बच्चों का अस्पताल',
  phones: ['+919045335203', '+918595458384'],
  phoneLabels: ['+91-9045335203', '+91-8595458384'],
  email: 'Shrayamhospital@gmail.com',
  address:
    'श्रयम हॉस्पिटल, ग्राउंड एवं प्रथम तल, द्वारिका कॉम्पलेक्स, जमील नर्सिंग होम के सामने, अंसारी रोड़, मुजफ्फरनगर, उ.प्र. - 251001',
  // English query gives more reliable results in Google Maps
  mapQuery:
    'Shrayam Hospital, Dwarika Complex, Opposite Jameel Nursing Home, Ansari Road, Muzaffarnagar, Uttar Pradesh 251001',
}

const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOSPITAL.mapQuery)}`
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(HOSPITAL.mapQuery)}&z=16&output=embed`
// Google Place ID of the "SHRAYAM Hospital" listing; opens the write-a-review dialog
const GOOGLE_PLACE_ID = 'ChIJifDSXAAbDDkRQMPOxpYVugE'
const REVIEW_LINK = `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`

const YEAR = new Date().getFullYear()

const SERVICES = [
  { icon: '💉', title: 'टीकाकरण (वैक्सिनेशन)', desc: 'सरकारी एवं वैकल्पिक सभी टीके समय पर, पूरी सावधानी के साथ।' },
  { icon: '🦠', title: 'संक्रमण संबन्धी रोगों का इलाज', desc: 'बुखार, खांसी-जुकाम, दस्त, टाइफाइड, डेंगू आदि का उपचार।' },
  { icon: '👶', title: 'नवजात शिशु की देखभाल', desc: 'जन्म के बाद शिशु की संपूर्ण जांच, स्तनपान व देखभाल की सलाह।' },
  { icon: '🌤️', title: 'नवजात पीलिया का इलाज', desc: 'पीलिया की जांच एवं फोटोथेरेपी द्वारा सुरक्षित इलाज।' },
  { icon: '🫁', title: 'अस्थमा (दमा) का प्रबंधन', desc: 'सांस फूलना, घरघराहट व एलर्जी का दीर्घकालिक प्रबंधन।' },
  { icon: '🧠', title: 'मिर्गी (दौरे) से संबन्धित रोगों का उपचार', desc: 'दौरे के कारणों की पहचान और उचित दवा द्वारा नियंत्रण।' },
  { icon: '📈', title: 'बच्चों के शारीरिक एवं मानसिक विकास की देखभाल', desc: 'लंबाई, वजन, पोषण व मानसिक विकास की नियमित निगरानी।' },
]

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
    </svg>
  )
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z" />
    </svg>
  )
}

export default function App() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-logo" aria-hidden="true">+</span>
            <span>
              <span className="brand-name">{HOSPITAL.name}</span>
              <span className="brand-tag">{HOSPITAL.tagline}</span>
            </span>
          </a>
          <nav className="nav">
            <a href="#services">सेवाएं</a>
            <a href="#doctor">डॉक्टर</a>
            <a href="#contact">संपर्क</a>
          </nav>
          <a className="btn btn-primary header-call" href={`tel:${HOSPITAL.phones[0]}`}>
            <PhoneIcon /> कॉल करें
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <span className="pill">बच्चों का अस्पताल · मुजफ्फरनगर</span>
              <h1>{HOSPITAL.name}</h1>
              <p className="hero-sub">
                आपके बच्चे के स्वास्थ्य की देखभाल — अनुभवी बाल रोग विशेषज्ञ के साथ, प्यार और विश्वास से।
              </p>
              <div className="fee-badge">
                परामर्श शुल्क <strong>मात्र ₹200/-</strong>
              </div>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href={`tel:${HOSPITAL.phones[0]}`}>
                  <PhoneIcon /> अभी कॉल करें
                </a>
                <a className="btn btn-outline btn-lg" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                  <MapIcon /> मैप पर देखें
                </a>
                <a className="btn btn-review btn-lg" href={REVIEW_LINK} target="_blank" rel="noopener noreferrer">
                  <StarIcon /> रिव्यू दें
                </a>
              </div>
            </div>

            <div className="doctor-card" id="doctor">
              <img className="doctor-photo" src="/doctor-kiran.jpeg" alt="डा. किरन - बाल रोग विशेषज्ञ" />
              <h2>डा. किरन</h2>
              <p className="doctor-degree">
                एम.बी.बी.एस., डी.सी.एच.
                <br />
                बाल रोग में फेलोशिप (एफ.आई.पी.)
              </p>
              <p className="doctor-role">बाल रोग विशेषज्ञ</p>
              <p className="doctor-role-en">(कंसल्टेंट पीडियाट्रिशियन)</p>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <h2 className="section-title">हमारी सेवाएं</h2>
            <p className="section-sub">नवजात से किशोरावस्था तक, बच्चों के हर स्वास्थ्य की देखभाल</p>
            <div className="services-grid">
              {SERVICES.map((s) => (
                <article className="service-card" key={s.title}>
                  <div className="service-icon" aria-hidden="true">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="contact">
          <div className="container contact-grid">
            <div>
              <h2 className="section-title left">सम्पर्क करें</h2>
              <ul className="contact-list">
                {HOSPITAL.phones.map((p, i) => (
                  <li key={p}>
                    <a className="contact-item" href={`tel:${p}`}>
                      <span className="contact-icon"><PhoneIcon /></span>
                      <span>
                        <small>फ़ोन {i + 1}</small>
                        <strong>{HOSPITAL.phoneLabels[i]}</strong>
                      </span>
                    </a>
                  </li>
                ))}
                <li>
                  <a className="contact-item" href={`mailto:${HOSPITAL.email}`}>
                    <span className="contact-icon"><MailIcon /></span>
                    <span>
                      <small>ईमेल</small>
                      <strong className="break">{HOSPITAL.email}</strong>
                    </span>
                  </a>
                </li>
                <li>
                  <a className="contact-item" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                    <span className="contact-icon"><MapIcon /></span>
                    <span>
                      <small>पता (मैप खोलने के लिए क्लिक करें)</small>
                      <strong>{HOSPITAL.address}</strong>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="map-wrap">
              <iframe
                title="श्रयम हॉस्पिटल मैप"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a className="btn btn-primary map-btn" href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                <MapIcon /> गूगल मैप में खोलें / रास्ता देखें
              </a>
              <a className="btn btn-review map-btn" href={REVIEW_LINK} target="_blank" rel="noopener noreferrer">
                <StarIcon /> गूगल पर अपना रिव्यू दें
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>
            <strong>{HOSPITAL.name}</strong> — {HOSPITAL.tagline}
          </p>
          <p className="footer-small">{HOSPITAL.address}</p>
          <p className="footer-small">© {YEAR} {HOSPITAL.name}. सर्वाधिकार सुरक्षित।</p>
        </div>
      </footer>

      <div className="mobile-bar">
        <a href={`tel:${HOSPITAL.phones[0]}`} className="mobile-bar-call">
          <PhoneIcon /> कॉल करें
        </a>
        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="mobile-bar-map">
          <MapIcon /> मैप
        </a>
        <a href={REVIEW_LINK} target="_blank" rel="noopener noreferrer" className="mobile-bar-review">
          <StarIcon /> रिव्यू
        </a>
      </div>
    </>
  )
}
