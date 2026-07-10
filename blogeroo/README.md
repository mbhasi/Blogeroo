# Blogeroo -- The Heart of the Internet

A full-stack blogging app: **Django REST Framework** backend + **React** frontend.

Authors can sign up, write blogs from a dashboard, edit/delete them, and anyone (logged in or
not) can comment. Every author gets a public author page, and there's a live AJAX search on the
home page and in the header.

## Project structure

```
blogeroo/
  backend/     Django + Django REST Framework API
  frontend/    React app (Create React App)
```

## 1. Backend setup (Django)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

python manage.py makemigrations accounts blogs
python manage.py migrate
python manage.py createsuperuser   # optional, for /admin/

python manage.py runserver
```

The API now runs at `http://localhost:8000`. You can browse it directly (DRF's browsable API) or
open `http://localhost:8000/admin/` to manage users, blogs, and comments.

### Key API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup/` | Create an account (multipart: name, username, email, password, profile_pic) |
| POST | `/api/auth/login/` | Log in, returns a token |
| POST | `/api/auth/logout/` | Log out (invalidates the token) |
| GET/PATCH/DELETE | `/api/auth/me/` | View/update/delete the logged-in account |
| GET | `/api/blogs/?search=foo&limit=8` | Search blogs by title (used by the AJAX search bar) |
| POST | `/api/blogs/` | Create a blog (auth required) |
| GET/PATCH/DELETE | `/api/blogs/<id>/` | View / edit / delete a single blog |
| GET | `/api/blogs/mine/` | The logged-in author's own blogs (dashboard) |
| GET | `/api/authors/<username>/` | An author's profile + their blogs |
| GET/POST | `/api/blogs/<id>/comments/` | List / add comments (open to guests) |

Authenticated requests use a token header: `Authorization: Token <token>`.

## 2. Frontend setup (React)

In a second terminal:

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`. In development, `package.json`'s `"proxy"` field
forwards any `/api/...` request to `http://localhost:8000`, so the two servers talk to each other
automatically -- no extra configuration needed.

## How the pieces map to the spec

- **Signup / Login** (`src/pages/SignupPage`, `src/pages/LoginPage`) -- each links to the other.
- **Dashboard** (`src/pages/Dashboard`) -- "Your Blogs" list with title + date + Edit/Delete, and a
  "Create +" button. Clicking a title opens the blog.
- **Create/Edit** (`src/pages/CreateEditBlog/BlogEditor.jsx`) -- one shared form component used for
  both, since they're nearly identical.
- **Header** (`src/components/Header`) -- logo, live search, and auth buttons that swap for a
  profile dropdown once logged in.
- **Footer** (`src/components/Footer`) -- brand, About blurb, and quick links to all four static
  pages (`src/pages/StaticPages`), each with real, filled-in copy.
- **Profile dropdown** (`src/components/ProfileDropdown`) -- hover to reveal Account / Logout.
- **Account page** (`src/pages/AccountPage`) -- editable name, read-only username, password change
  (via current + new password), photo change, and account deletion.
- **Blog page** (`src/pages/BlogPage`) -- title, author (links to author page), date, full text,
  and comments (`src/components/CommentSection`), open to guests too.
- **Author page** (`src/pages/AuthorPage`) -- all of that author's blog titles + dates.
- **Home page** (`src/pages/HomePage`) -- centered "Blogeroo" wordmark, "The Heart of the Internet"
  tagline, and the same AJAX search bar used in the header.
- **Search** (`src/components/SearchBar`) -- one reusable component (variant prop only changes
  size) powers both the header and home page searches, with a debounced dropdown of live results
  and no separate search results page.

## A couple of implementation notes

- **Passwords are never stored or shown in plain text** -- Django hashes them, which is one-way.
  The Account page shows a masked placeholder for the password and lets you change it by entering
  your current password plus a new one, rather than displaying the real value (which no
  application, including Blogeroo, can actually do securely).
- **Guest comments**: since the spec says "anyone" can comment, comments don't require login --
  logged-in users are attributed by their account name automatically, and guests can type in a
  display name.
- This is a **development** configuration (SQLite database, `DEBUG = True`, permissive CORS, a
  placeholder `SECRET_KEY`). Review the notes at the top of `backend/blogeroo/settings.py` before
  deploying anywhere public.
