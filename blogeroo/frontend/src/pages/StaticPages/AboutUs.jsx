import './StaticPage.css';

export default function AboutUs() {
  return (
    <div className="static-page">
      <h1>About Us</h1>
      <p>
        Blogeroo started from a simple frustration: the best writing on the internet was getting
        buried under algorithms, paywalls, and endless feeds designed to keep you scrolling rather
        than reading. We wanted a place that felt more like a favorite notebook than a newsfeed --
        somewhere a person could sit down, write something honest, and have it actually be read.
      </p>
      <p>
        That's what Blogeroo is: a straightforward home for writers of every kind. Whether you're
        documenting a hobby, thinking out loud about your work, telling a story, or just want a
        place to put your words that isn't owned by a giant platform, Blogeroo gives you a clean
        page, a simple dashboard, and an audience of real readers who came looking for something to
        read.
      </p>
      <h2>What we believe</h2>
      <ul>
        <li>Good writing deserves a simple, distraction-free home.</li>
        <li>Every author should own their own page, their own words, and their own voice.</li>
        <li>Readers and writers should be able to talk to each other -- so every blog has comments.</li>
        <li>The internet is better when it's made of people, not just algorithms.</li>
      </ul>
      <p>
        We're a small team building Blogeroo one feature at a time, and we're glad you're here.
        Thanks for reading -- and if you haven't yet, we hope you'll write something too.
      </p>
    </div>
  );
}
