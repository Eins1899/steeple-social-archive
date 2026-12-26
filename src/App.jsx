import { useState } from 'react'

// Plain outline icons for the sample posts. Decorative, so hidden from screen readers.
const ICONS = {
  heart: 'M12 20 4.5 12.4a4.6 4.6 0 0 1 6.5-6.5l1 1 1-1a4.6 4.6 0 0 1 6.5 6.5z',
  comment: 'M4 5h16v11h-9l-4 4v-4H4z',
  send: 'M3 11 21 4l-6 16-4-7zM11 13 21 4',
  save: 'M6 4h12v16l-6-5-6 5z',
  like: 'M4 11h4v9H4zM8 12l4-8c1.7 0 2.5 1.2 2.2 2.7L13.5 10H20l-1.8 10H8',
  share: 'M13 5l7 6-7 6v-4c-4 0-7 1.5-9 5 0-6 3.5-9.5 9-10z',
  more: 'M4 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM18 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0z',
  audio: 'M9 18V5l10-2v13M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z',
}
const Icon = ({ name }) => <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={ICONS[name]} /></svg>
const Avatar = () => <span className="avatar" aria-hidden="true">YC</span>

function FacebookPost({ image, caption }) {
  return (
    <div className="post">
      <div className="post-head"><Avatar /><strong>Your church name</strong><Icon name="more" /></div>
      <p className="post-caption">{caption}</p>
      {image}
      <div className="post-actions post-actions-words" aria-hidden="true"><span><Icon name="like" />Like</span><span><Icon name="comment" />Comment</span><span><Icon name="share" />Share</span></div>
    </div>
  )
}

// The overlay sits below the post image, so it never covers the headline.
function InstagramReel({ image, caption }) {
  return (
    <div className="post reel">
      {image}
      <div className="reel-overlay">
        <div>
          <div className="post-head"><Avatar /><strong>yourchurch</strong></div>
          <p className="post-caption">{caption}</p>
          <p className="reel-audio"><Icon name="audio" />Original audio</p>
        </div>
        <div className="reel-icons" aria-hidden="true"><Icon name="heart" /><Icon name="comment" /><Icon name="send" /><Icon name="more" /></div>
      </div>
    </div>
  )
}

// "1 of 5" is part of the post image.
function InstagramCarousel({ image, caption }) {
  return (
    <div className="post">
      <div className="post-head"><Avatar /><strong>yourchurch</strong><Icon name="more" /></div>
      {image}
      <div className="post-actions" aria-hidden="true">
        <span><Icon name="heart" /><Icon name="comment" /><Icon name="send" /></span>
        <span className="dots"><i /><i /><i /><i /><i /></span>
        <span><Icon name="save" /></span>
      </div>
      <p className="post-caption"><strong>yourchurch</strong> {caption}</p>
    </div>
  )
}

const POSTS = [
  { img: 'sample-quote', Frame: FacebookPost, kind: 'A quote post', alt: 'Example quote post reading: What you can’t carry, He already holds.', caption: 'Carrying something heavy? You don’t have to hold it alone. Come and join us this Sunday.' },
  { img: 'sample-reel-cover', Frame: InstagramReel, kind: 'A reel cover', alt: 'Example reel cover reading: Anxious about this week? Start with prayer.', caption: 'Worried about the week ahead? Bring it to God first. Come and pray with us.' },
  { img: 'sample-carousel', Frame: InstagramCarousel, kind: 'A carousel, first slide', alt: 'Example carousel slide reading: Three reminders for a heavy week.', caption: 'Has it been a long week? Here are three things to hold on to. Swipe, then share it with a friend.' },
]

const STEPS = [
  ['Send your sermon', 'Audio is fine. Each week, email the recording or a link to it.'],
  ['I draft three posts', 'Captions, royalty-free music and quotes taken word for word from your sermon. I use AI tools to help with the drafting, and I check every post myself.'],
  ['You approve', 'You get a simple link to look over each post. Approve it, ask for a change, or say no. Then I schedule the approved posts on Facebook and Instagram.'],
]

const PROMISES = [
  ['Your church owns its accounts.', 'I only hold admin access to schedule posts, and you can remove it whenever you like.'],
  ['Quotes are word for word.', 'I never reword or invent what your preacher said.'],
  ['AI helps, a person checks.', 'I use AI tools for the first draft. Nothing is posted without your approval.'],
  ['Royalty-free music only.', 'So posts are not muted or taken down.'],
  ['Children are protected.', 'I will not post identifiable images of children without consent from a parent or guardian.'],
]

const FAQ = [
  ['Do we need to film our sermons?', 'No. Audio recordings work well. If you already record on Zoom or film your services, that works too.'],
  ['Why is it cheaper than an agency?', 'It is a one-person service built for small churches, and I use tools to do the repetitive work. You get posts made from your own sermon without the agency overheads.'],
  ['What do you need from us?', 'The sermon recording each week, and access to your Facebook and Instagram pages so I can schedule posts. I will walk you through that the first time.'],
  ['Who approves the posts?', 'You do, every time. Nothing is published until you say yes.'],
  ['Which platforms do you cover?', 'Facebook and Instagram. If you would like TikTok or YouTube Shorts as well, just ask.'],
  ['Can we cancel?', 'Yes, in any month, with one email. There is no contract.'],
]

// Set to a path such as '/images/portrait.webp' when the photo arrives, or to null to run the section without one.
const PORTRAIT = 'placeholder'

const Todo = ({ children }) => <span className="todo">{children}</span>

function Wordmark() {
  return <a className="wordmark" href="#top" ><span>Steeple</span> <span>Social</span></a>
}

function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-main">
        <nav className="topnav" aria-label="Main">
          <Wordmark />
          <div className="topnav-links"><a href="#how">How it works</a><a href="#pricing">Pricing</a><a href="#faq">Questions</a><a href="#trial">Free trial</a></div>
        </nav>
        <div className="hero-copy">
          <h1>Sunday’s message, <b>beyond the building.</b></h1>
          <p className="hero-lead">Steeple Social turns your sermon into three short, captioned posts a week for Instagram and Facebook. Nothing goes out until you have approved it.</p>
          <div className="hero-actions">
            <a className="btn" href="#trial">Ask for a free trial</a>
            <a className="textlink" href="#pricing">See pricing</a>
          </div>
          <p className="hero-note"><b>Free two-week trial for small UK churches.</b> No card needed. After that it is from £120 a month, and one email cancels it.</p>
        </div>
      </div>
      <img className="hero-photo" src="/images/church-spire-sunrise-wells-1600.webp"
        srcSet="/images/church-spire-sunrise-wells-800.webp 800w, /images/church-spire-sunrise-wells-1600.webp 1600w"
        sizes="(max-width: 640px) 128vw, (max-width: 1100px) 80vw, 62vw" width="1600" height="2400" alt="A church spire against a pale sunrise sky" />
    </header>
  )
}

function Photo({ name, alt, sizes, className, w = 1600, h }) {
  return <img className={className} src={`/images/${name}-1600.webp`} srcSet={`/images/${name}-800.webp 800w, /images/${name}-1600.webp 1600w`} sizes={sizes} width={w} height={h} alt={alt} loading="lazy" />
}

function Intro() {
  return (
    <section className="intro">
      <p>You get posts made from your own sermon <b>without the agency overheads.</b></p>
    </section>
  )
}

function SundayToFeed() {
  const [send, draft, approve] = STEPS
  return (
    <section className="flow" id="how">
      <h2>From Sunday <b>to your feed</b></h2>
      <ol>
        <li className="flow-send">
          <Photo name="sunlit-carved-pew-end" h={1068} sizes="(max-width: 820px) 100vw, 50vw" alt="Sunlight on the carved end of a wooden pew" />
          <div><h3>{send[0]}</h3><p>{send[1]}</p></div>
        </li>
        <li className="flow-draft">
          <div><h3>{draft[0]}</h3><p>{draft[1]}</p></div>
          {POSTS.map((p) => (
            <figure key={p.img}>
              <p.Frame caption={p.caption} image={<img src={`/images/posts/${p.img}.webp`} width="1080" height="1350" alt={p.alt} loading="lazy" />} />
              <figcaption>{p.kind}</figcaption>
            </figure>
          ))}
        </li>
        <li className="flow-approve">
          <Photo name="hands-holding-phone-kitchen" h={1067} sizes="(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 32vw" alt="Hands holding a phone in a bright kitchen" />
          <div><h3>{approve[0]}</h3><p>{approve[1]}</p></div>
        </li>
      </ol>
    </section>
  )
}

function Plan({ name, price, children }) {
  return <div className="plan"><h3>{name}</h3><p className="amt">{price}</p><ul>{children}</ul></div>
}

function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="section-head">
        <h2>Priced for church budgets, <b>not agency budgets.</b></h2>
        <p>Try it free for two weeks. No card and no contract. You keep the posts whether or not you carry on.</p>
      </div>
      <Plan name="Core" price={<>£120 <small>a month</small></>}>
        <li>Three posts a week from your sermon, audio or video</li><li>Captions and royalty-free music</li><li>Scheduled on Facebook and Instagram</li><li>A simple approval link</li><li>A one-page summary each month</li>
      </Plan>
      <Plan name="Plus" price={<>£180 <small>a month</small></>}>
        <li>Everything in Core</li><li>A weekly quote graphic or carousel</li><li>Two event or announcement graphics a month</li><li>A profile tune-up when you start: bio, link, service times</li>
      </Plan>
      <Plan name="Season packs" price={<><small>from</small> £90 <small>one-off</small></>}>
        <li>Four weeks of content for Advent or Easter</li><li>Planned around your services and events</li><li>No monthly commitment</li>
      </Plan>
      <p className="pricing-note">No setup fee. Cancel any month with one email. Prices are as shown. I am not VAT-registered, so no VAT is added.</p>
    </section>
  )
}

function Band() {
  return <img className="band" src="/images/stained-glass-window-light-chapel-1600.webp" srcSet="/images/stained-glass-window-light-chapel-800.webp 800w, /images/stained-glass-window-light-chapel-1600.webp 1600w, /images/stained-glass-window-light-chapel-2400.webp 2400w" sizes="100vw" alt="Light from stained glass windows on a plain wall and empty chairs" loading="lazy" />
}

function HowIWork() {
  return (
    <section className="split promises-section">
      <div>
        <h2>Careful with your words, <b>your accounts and your people.</b></h2>
        <Photo name="clasped-hands-prayer-pew" h={1488} sizes="320px" alt="Hands clasped in prayer on the back of a pew" />
      </div>
      <dl className="promises">{PROMISES.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </section>
  )
}

function About() {
  return (
    <section className={PORTRAIT ? 'about has-portrait' : 'about'}>
      {PORTRAIT === 'placeholder' && <div className="portrait"><Todo>Photo of you goes here (a friendly, real one)</Todo></div>}
      {PORTRAIT && PORTRAIT !== 'placeholder' && <img className="portrait" src={PORTRAIT} alt="" loading="lazy" />}
      <h2>Hello, I’m <b><Todo>[Your first name]</Todo>.</b></h2>
      <p>I currently run social media for a church in London, and I started Steeple Social because I saw how hard it is for a small church team to post regularly alongside everything else they do. It is a one-person service, so you will always deal with me directly.</p>
    </section>
  )
}

function Faq() {
  return (
    <section className="faq-section" id="faq">
      <h2>Things <b>pastors ask.</b></h2>
      <div className="faq">
        {[FAQ.slice(0, 3), FAQ.slice(3)].map((column, i) => (
          <div key={i}>{column.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        ))}
      </div>
    </section>
  )
}

function TrialForm() {
  const [state, setState] = useState('idle')
  async function onSubmit(e) {
    e.preventDefault()
    setState('sending')
    const data = new FormData(e.target)
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
      setState(res.ok ? 'done' : 'error')
    } catch { setState('error') }
  }
  return (
    <section className="trial" id="trial">
      <Photo name="friends-on-church-steps" h={2336} sizes="(max-width: 640px) 100vw, 42vw" alt="A group of people on the steps of a building with a pointed arch doorway" />
      <div className="trial-intro">
        <h2>Start with a <b>free two-week trial.</b></h2>
        <p>Send me one sermon and I will send back a week of posts to look over. If it is not for you, there is nothing to cancel.</p>
      </div>
      <div className="trial-form">
        {state === 'done' ? <p className="thanks" role="status">Thank you. I will be in touch within a day or two.</p> : (
          <form name="trial" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit}>
            <input type="hidden" name="form-name" value="trial" />
            <p className="hp"><label>Leave empty <input name="bot-field" /></label></p>
            <div className="grid">
              <label>Your name<input name="name" required /></label>
              <label>Church name<input name="church" required /></label>
              <label>Town<input name="town" /></label>
              <label>Church Instagram handle<input name="instagram" placeholder="@" /></label>
              <label className="full">Your email<input type="email" name="email" required /></label>
              <label className="full">Anything you would like me to know? (optional)<textarea name="message" rows="3" /></label>
            </div>
            <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Ask for my free trial'}</button>
            {state === 'error' && <p className="err" role="alert">Something went wrong. Please email hello@steeplesocial.co.uk instead.</p>}
          </form>)}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Intro />
        <SundayToFeed />
        <Pricing />
        <HowIWork />
        <Band />
        <About />
        <Faq />
        <TrialForm />
      </main>
      <footer className="footer">
        <p><strong>Steeple Social</strong>: Sunday’s message, beyond the building.</p>
        <p>Steeple Social is a trading name of <Todo>[Your full name]</Todo>, <Todo>[Address: town and county at minimum; check what UK rules require]</Todo>.</p>
        <p>Email: <a href="mailto:hello@steeplesocial.co.uk">hello@steeplesocial.co.uk</a></p>
        <p>This site uses no cookies and does not track visitors. If you email me, I will only use your details to reply.</p>
      </footer>
    </>
  )
}
