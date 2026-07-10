import './StaticPage.css';

export default function ContactUs() {
  return (
    <div className="static-page">
      <h1>Contact Us</h1>
      <p>
        Have a question, found a bug, or just want to say hello? We'd love to hear from you. Here's
        the best way to reach the Blogeroo team depending on what you need:
      </p>
      <ul className="contact-list">
        <li>
          <strong>General support:</strong> support@blogeroo.com -- account issues, questions about
          how something works, or trouble publishing a blog.
        </li>
        <li>
          <strong>Report a problem:</strong> abuse@blogeroo.com -- to flag a blog or comment that
          breaks our Terms of Service.
        </li>
        <li>
          <strong>Press and partnerships:</strong> press@blogeroo.com -- for media inquiries or
          collaboration ideas.
        </li>
        <li>
          <strong>Mailing address:</strong> Blogeroo HQ, 128 Story Lane, Suite 4, Internetville
        </li>
      </ul>
      <p>
        We read every message and aim to reply within two business days. Thanks for taking the
        time to write to us -- it's always appreciated.
      </p>
    </div>
  );
}
