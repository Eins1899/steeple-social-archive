import { useState } from 'react'

const POSTS = [
  { img: 'sample-quote', kind: 'A quote post', alt: 'Example quote post reading: Small faithful steps still count.' },
  { img: 'sample-reel-cover', kind: 'A reel cover', alt: 'Example reel cover reading: You were never meant to carry it alone.' },
  { img: 'sample-carousel', kind: 'A carousel, first slide', alt: 'Example carousel slide reading: Start the week held, not hurried.' },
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

const Todo = ({ children }) => <span className="todo">{children}</span>

function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="Steeple Social, home"><span>Steeple</span><span>Social</span></a>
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

function SamplePosts() {
  return (
    <section className="samples" id="samples">
      <div className="samples-intro">
        <h2>One sermon, <b>three posts a week.</b></h2>
        <p>These are examples. Yours carry your church’s name and words from your own sermon.</p>
        <p><Todo>[Placeholder wording on these three posts: swap for the real sample posts]</Todo></p>
      </div>
      {POSTS.map((p) => (
        <figure key={p.img}>
          <img src={`/images/posts/${p.img}.webp`} width="1080" height="1350" alt={p.alt} loading="lazy" />
          <figcaption>{p.kind}</figcaption>
        </figure>
      ))}
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing"><div className="wrap">
      <div className="eyebrow">Pricing</div>
      <h2>Priced for church budgets, not agency budgets.</h2>
      <p className="sub">Try it free for two weeks. No card and no contract. You keep the posts whether or not you carry on.</p>
      <div className="price">
        <div className="plan"><h3>Core</h3><div className="amt">£120 <small>a month</small></div>
          <ul><li>Three posts a week from your sermon, audio or video</li><li>Captions and royalty-free music</li><li>Scheduled on Facebook and Instagram</li><li>A simple approval link</li><li>A one-page summary each month</li></ul></div>
        <div className="plan hl"><h3>Plus</h3><div className="amt">£180 <small>a month</small></div>
          <ul><li>Everything in Core</li><li>A weekly quote graphic or carousel</li><li>Two event or announcement graphics a month</li><li>A profile tune-up when you start: bio, link, service times</li></ul></div>
        <div className="plan"><h3>Season packs</h3><div className="amt"><small>from</small> £90 <small>one-off</small></div>
          <ul><li>Four weeks of content for Advent or Easter</li><li>Planned around your services and events</li><li>No monthly commitment</li></ul></div>
      </div>
      <p className="fine">No setup fee. Cancel any month with one email. <Todo>[VAT line: confirm before publishing. “No VAT is charged” is only true if you are not VAT-registered.]</Todo></p>
    </div></section>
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
    <section id="trial"><div className="wrap">
      <div className="final">
        <h2>Start with a free two-week trial.</h2>
        <p>Send me one sermon and I will send back a week of posts to look over. If it is not for you, there is nothing to cancel.</p>
        {state === 'done' ? <p className="thanks">Thank you. I will be in touch within a day or two.</p> : (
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
            <button className="pill light" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Ask for my free trial'}</button>
            {state === 'error' && <p className="err">Something went wrong. Please email hello@steeplesocial.co.uk instead.</p>}
          </form>)}
      </div>
    </div></section>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <SamplePosts />
      <section id="how"><div className="wrap">
        <div className="eyebrow">How it works</div><h2>One sermon in. A week of posts out.</h2>
        <div className="steps">{STEPS.map(([t, d], i) => <div className="step" key={t}><div className="n">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>
      <Pricing />
      <section><div className="wrap">
        <div className="eyebrow">How I work</div><h2>Careful with your words, your accounts and your people.</h2>
        <div className="promise">{PROMISES.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}</div>
      </div></section>
      <section><div className="wrap about">
        <div className="portrait">Photo of you goes here<br />(a friendly, real one)</div>
        <div>
          <div className="eyebrow">Who you will be working with</div>
          <h2>Hello, I’m <Todo>[Your first name]</Todo>.</h2>
          <p className="sub big">I currently run social media for a church in London, and I started Steeple Social because I saw how hard it is for a small church team to post regularly alongside everything else they do. It is a one-person service, so you will always deal with me directly.</p>
        </div>
      </div></section>
      <section id="faq"><div className="wrap">
        <div className="eyebrow">Questions</div><h2>Things pastors ask.</h2>
        <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>
      <TrialForm />
      <div className="wrap"><footer>
        <div><strong>Steeple Social</strong>: Sunday’s message, beyond the building.</div>
        <div>Steeple Social is a trading name of <Todo>[Your full name]</Todo>, <Todo>[Address: town and county at minimum; check what UK rules require]</Todo>.</div>
        <div>Email: <a href="mailto:hello@steeplesocial.co.uk">hello@steeplesocial.co.uk</a></div>
        <div>This site uses no cookies and does not track visitors. If you email me, I will only use your details to reply.</div>
      </footer></div>
    </>
  )
}
