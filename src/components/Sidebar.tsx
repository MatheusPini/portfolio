import styled from './Sidebar.module.scss';

const Sidebar = () => {
  return (
    <aside className={styled.sidebar}>
      <div className={styled.searchContainer}>
        <h2 className={styled.sectionTitle}>Search</h2>
        <input type="text" placeholder="Search..." className={styled.searchInput} />
      </div>
      <div className={styled.searchContainer}>
        <h2 className={styled.sectionTitle}>Recent Posts</h2>
        <ul className={styled.navList}>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Post 1</a></li>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Post 2</a></li>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Post 3</a></li>
        </ul>
      </div>
      <div>
        <h2 className={styled.sectionTitle}>Categories</h2>
        <ul className={styled.navList}>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Technology</a></li>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Health</a></li>
          <li className={styled.navItem}><a href="#" className={styled.navLink}>Finance</a></li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;