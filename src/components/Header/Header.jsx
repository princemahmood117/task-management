import image from '../../assets/frame.png'

const Header = () => {
    
  return (
    <div>
      <nav className="py-4 md:py-4 fixed top-0 w-full bg-[#191D26] z-50">
        <div className="container mx-auto flex items-center justify-between gap-x-6">
          <a href="/">
            <img className="h-[45px]" src={image} alt="Lws" />
          </a>         
        </div>
      </nav>
    </div>
  );
};

export default Header;
