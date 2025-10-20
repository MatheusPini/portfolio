import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Content from "./components/Content";
import styled from "./App.module.scss";

function App() {
  return (
    <div className={styled.pageLayout}>
      <Navbar />
      <Sidebar />
      <Content />
      <footer
        className={styled.footer}
      >
        <p>© 2025 My Blog</p>
      </footer>
    </div>
  );
}

export default App;