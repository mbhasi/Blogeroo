import './Avatar.css';

// Renders a user's profile picture, or -- if they haven't set one -- a
// colored circle with their initial. Used anywhere an author's photo
// shows up: the header, dropdown, account page, and author page.
export default function Avatar({ src, name, size = 36 }) {
  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Profile'}
        className="avatar-img"
        style={{ width: size, height: size }}
      />
    );
  }

  const initial = name ? name.trim().charAt(0).toUpperCase() : '?';

  return (
    <div
      className="avatar-fallback"
      style={{ width: size, height: size, fontSize: size * 0.45 }}
      aria-label={name || 'Profile'}
    >
      {initial}
    </div>
  );
}
