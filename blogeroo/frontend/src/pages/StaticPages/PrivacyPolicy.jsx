import './StaticPage.css';

export default function PrivacyPolicy() {
  return (
    <div className="static-page">
      <h1>Privacy Policy</h1>
      <p className="static-page-updated">Last updated: July 2026</p>

      <p>
        This Privacy Policy explains what information Blogeroo collects when you use our service,
        how we use it, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <p>When you create a Blogeroo account, we collect the information you give us directly:</p>
      <ul>
        <li>Your name, username, and email address</li>
        <li>A password, which we store only in encrypted (hashed) form -- never in plain text</li>
        <li>An optional profile picture</li>
        <li>Any blogs and comments you choose to publish</li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To create and secure your account, and let you log in</li>
        <li>To display your name, username, and photo alongside blogs and comments you publish</li>
        <li>To operate core features like search, your dashboard, and your author page</li>
        <li>To respond if you contact us for support</li>
      </ul>

      <h2>What we don't do</h2>
      <p>
        We don't sell your personal information to third parties, and we don't show your email
        address or password to other users. Your blogs, your name, and your username are public by
        design, since Blogeroo is a publishing platform -- so please don't include information in a
        blog or comment that you don't want to be public.
      </p>

      <h2>Your choices</h2>
      <p>
        You can update your name, password, or profile photo at any time from your Account page.
        You can delete individual blogs from your Dashboard, or permanently delete your account and
        all of your content from the Account page. Account deletion is immediate and cannot be
        undone.
      </p>

      <h2>Contact us</h2>
      <p>
        If you have questions about this policy, reach out any time -- see our Contact Us page for
        details.
      </p>
    </div>
  );
}
