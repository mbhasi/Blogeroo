import SearchBar from '../../components/SearchBar/SearchBar';
import './HomePage.css';

export default function HomePage() {
  return (
    <div className="home-page">
      <h1 className="home-title">Blogeroo</h1>
      <p className="home-subtitle">The Heart of the Internet</p>
      <div className="home-search">
        <SearchBar variant="home" />
      </div>
    </div>
  );
}
