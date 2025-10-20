import styled from "./Navbar.module.scss";

const Navbar = () => {
  return (
    <nav className={styled.navbar}>
      <ul className={styled.navList}>
        <li className={styled.navItem}>
          <a href="#">Home</a>
        </li>
        <li className={styled.navItem}>
          <a href="#">About</a>
        </li>
        <li className={styled.navItem}>
          <a href="#">Contact</a>
        </li>
      </ul>
      <div className={styled.logo}>
        <a href="#">MyBlog</a>
      </div>
      <div>
        <h2 className={styled.searchTitle}>Search</h2>
        <input
          type="text"
          placeholder="Search..."
          className={styled.searchInput}
        />
      </div>
    </nav>
  );
};

export default Navbar;