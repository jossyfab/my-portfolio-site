const Navbar = () => {
    return ( 
        <nav className="flex items-center justify-between px-8 py-6">

          <h2 className="text-2xl font-bold">Josiah</h2>

          <div className="flex gap-8">
            <a href="#home" className="hover:text-blue-400 transition">Home</a>
            <a href="#about" className="hover:text-blue-400 transition">About</a>
            <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
            <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
            <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
          </div>

        </nav>


     );
}
 
export default Navbar ;