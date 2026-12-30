import { ArrowDown, ArrowUpRight, MapPin, Heart, Sparkles, Flower2, Music2, Sun, PartyPopper } from 'lucide-react';

// Add the real links here before publishing. Use the full Google Maps URL and
// WhatsApp number with country code (digits only, e.g. 919876543210).
const MAP_URL = '';
const WHATSAPP_NUMBER = '';

const events = [
  {
    id: 'phoolon', number: '01', title: 'Phoolon Ki Mehfil', subtitle: 'A garden of joy', icon: Flower2,
    description: "A joyful afternoon filled with flowers, laughter and festive cheer! Join us as we celebrate with a vibrant Haldi ceremony, surrounded by loved ones, playful moments and a whole lot of sunshine.",
    date: 'February 22', time: '12 noon', venue: 'Magha 23', dress: 'Shades of Green', tone: 'green'
  },
  {
    id: 'promises', number: '02', title: 'Circles of Promises', subtitle: 'The wedding ceremony', icon: Heart,
    description: "The day we've all been waiting for is finally here! We are here to celebrate the union of two hearts, surrounded by love, laughter and the blessings of our families. From the Ghurchari and grand Baraat to the sacred Pheras, let's make this day truly unforgettable.",
    date: 'February 23', time: '10 AM onwards', venue: 'Amphitheatre', dress: 'Traditional festive wear', tone: 'cream', schedule: [['Ghurchari', '10 AM'], ['Baraat', '11 AM'], ['Pheras', '12 noon']]
  },
  {
    id: 'glitz', number: '03', title: 'Glitz Gala', subtitle: 'A night that shines', icon: Music2,
    description: "Get ready for a night of music, dance and endless celebration! You're invited for an evening filled with electrifying performances and joyful moments. Bring your sparkle and dress in your most dazzling glitters for a night that shines as bright as the celebrations!",
    date: 'February 22', time: '7 PM onwards', venue: 'Atmos', dress: 'All Glitter', tone: 'rose'
  },
  {
    id: 'happily', number: '04', title: 'Happily Ever After', subtitle: 'An evening of elegance', icon: Sparkles,
    description: "An evening of elegance, celebration and togetherness awaits! Raise a toast to the newlyweds. Get ready for a night filled with love, laughter, music and unforgettable memories. Drape yourself in the timeless charm of Banarasi and let's make the evening truly special!",
    date: 'February 23', time: '7:30 PM onwards', venue: 'Magha 5', dress: 'Banarasi', tone: 'blush'
  }
];

function App() {
  const rsvp = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! We'd love to RSVP for Sankalp and Nancy's wedding.")}`
    : '#contact';

  return <main>
    <nav className="nav"><a className="monogram" href="#home">S<span>&</span>N</a><div className="nav-links"><a href="#events">Celebrations</a><a href="#details">The details</a><a className="nav-rsvp" href={rsvp}>RSVP <ArrowUpRight size={14}/></a></div></nav>

    <section className="hero" id="home">
      <div className="hero-glow" />
      <div className="hero-inner">
        <p className="eyebrow light">WITH THE BLESSINGS OF OUR FAMILIES</p>
        <div className="ornament">✦ &nbsp; ✧ &nbsp; ✦</div>
        <p className="small-blessing">With the heavenly blessings of</p>
        <p className="family">Smt. late Vimlesh Gupta<br/> &amp; Sm. late Krishna Chandra Gupta</p>
        <p className="invite-label">TOGETHER WITH OUR FAMILIES, WE INVITE YOU TO CELEBRATE THE WEDDING OF</p>
        <h1>Sankalp <em>&amp;</em><br/>Nancy</h1>
        <div className="name-rule"><span>❧</span></div>
        <p className="family-lines">Son of Mrs. Rakhi &amp; Mr. Ravi Gupta<br/><span>and</span><br/>Daughter of Mrs. Pooja &amp; Mr. Vikas Chand Kesharwani</p>
        <a href="#events" className="discover">EXPLORE THE CELEBRATIONS <ArrowDown size={15}/></a>
      </div>
      <div className="hero-side">A CELEBRATION OF LOVE · #SHANCE</div>
    </section>

    <section className="intro" id="events"><p className="eyebrow">SAVE THE DATES</p><h2>Four moments.<br/><em>One beautiful beginning.</em></h2><p className="intro-copy">From sunlit flowers to a sparkling evening, we cannot wait to celebrate with you.</p><div className="event-index">{events.map((event) => <a href={`#${event.id}`} key={event.id}><span>{event.number}</span><b>{event.title}</b><ArrowUpRight size={16}/></a>)}</div></section>

    {events.map((event) => {
      const Icon = event.icon;
      return <section className={`event-section ${event.tone}`} id={event.id} key={event.id}>
        <div className="event-number">{event.number} / 04</div>
        <div className="event-content"><div className="event-icon"><Icon size={23} strokeWidth={1.3}/></div><p className="eyebrow">{event.subtitle}</p><h2>{event.title}</h2><div className="short-line"/><p className="event-description">{event.description}</p>
          <div className="event-details"><div><span>DATE</span><strong>{event.date}</strong></div><div><span>TIME</span><strong>{event.time}</strong></div><div><span>VENUE</span><strong>{event.venue}</strong></div><div><span>DRESS CODE</span><strong>{event.dress}</strong></div></div>
          {event.schedule && <div className="schedule">{event.schedule.map(([label, time]) => <div key={label}><span>{label}</span><b>{time}</b></div>)}</div>}
          <a className="text-link" href={MAP_URL || '#details'} target={MAP_URL ? '_blank' : undefined} rel="noreferrer">VIEW VENUE <ArrowUpRight size={15}/></a>
        </div>
        <div className="event-side-note">SANKALP &amp; NANCY · FEBRUARY</div>
      </section>;
    })}

    <section className="couple" id="details"><p className="eyebrow light">THE BEGINNING OF FOREVER</p><div className="couple-mark">S <span>&amp;</span> N</div><h2>He found his forever,<br/>she found her home,<br/><em>and together, they'll write a story of their own.</em></h2><div className="couple-divider">✦ &nbsp; ✧ &nbsp; ✦</div><p className="hashtag">#SHANCE</p></section>

    <section className="rsvp-section" id="contact"><div className="rsvp-card"><p className="eyebrow">KINDLY REPLY</p><h2>Your presence<br/><em>is our present.</em></h2><p>We would be delighted to celebrate these special moments with you.</p><a className="rsvp-button" href={rsvp} target={WHATSAPP_NUMBER ? '_blank' : undefined} rel="noreferrer">RSVP ON WHATSAPP <ArrowUpRight size={16}/></a>{!WHATSAPP_NUMBER && <small>To activate this button, add your WhatsApp number in <code>src/App.tsx</code>.</small>}</div></section>
    <footer><span>WITH LOVE,</span><strong>Sankalp <i>&amp;</i> Nancy</strong><span>SEE YOU THERE · #SHANCE</span></footer>
  </main>;
}

export default App;
