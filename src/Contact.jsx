
const Contact = () => {
  return (
    <section id="contact" className="px-8 py-20">
      <h2 className="text-3xl font-bold mb-6">
        Contact Me
      </h2>

      <p className="text-lg mb-6">
        I'm open to frontend development opportunities and
        would love to hear from you.
      </p>

      <div className="flex flex-wrap gap-4">
       
        <a
          href="https://mail.google.com/mail/?view=cm&to=emeghajosiah@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
        >
          Email Me
        </a>

       
        <a
          href="https://github.com/jossyfab"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
        >
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;