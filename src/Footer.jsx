const Footer = () => {
return ( 
<footer className="border-t border-gray-700 px-8 py-6 text-center"> <p className="text-sm text-gray-400">
  © 2026 Josiah. All rights reserved. </p>


  <p className="mt-2 text-sm text-gray-400">
    Built with React and Tailwind CSS.
  </p>

  <div className="flex justify-center gap-6 mt-4">
    <a
      href="https://github.com/jossyfab"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 hover:text-blue-400 transition"
    >
      GitHub
    </a>

    <a
      href="mailto:YOUR_EMAIL@example.com"
      className="text-gray-400 hover:text-blue-400 transition"
    >
      Email
    </a>
  </div>
</footer>


);
};

export default Footer;

