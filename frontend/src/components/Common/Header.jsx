import Topbar from './Topbar'
import Navbar from './Navbar'

const Header = () => {
  return (
    <header className="border-b border-gray-200">
      {/* topbar  */}
      <Topbar />
      {/* navbar  */}
      <Navbar />
      {/* cart drawer  */}
    </header>
  );
}

export default Header