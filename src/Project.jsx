import taskManagerImage from "./assets/task-manager.png";
import ecommerceImage from "./assets/ecommerce.png";
import validationAppImage from "./assets/contact-form.png";

const Projects = () => {
  return (
    <section id="projects" className="px-4 sm:px-8 py-20">
      <h2 className="text-3xl font-bold mb-8">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <div className="flex flex-col h-full bg-slate-900 border border-gray-700 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 transition duration-300">

          <img
            src={taskManagerImage}
            alt="Task Manager App"
            className="w-full h-48 object-cover rounded-lg mb-6"
          />



          <h3 className="text-2xl font-bold mb-3 text-blue-400">
            Task Manager
          </h3>

          <p className="mb-4">
            A responsive task manager built with React and
            Tailwind CSS. Users can add, edit, delete, and
            complete tasks.
          </p>

          <p className="font-semibold mb-4">
            React • Tailwind CSS • LocalStorage
          </p>

          <div className="flex gap-4 mt-auto pt-4">
           <a
              href="https://task-manager-ecru-psi-8m2w5pm115.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/jossyfab/task-manager"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-4 py-2 rounded-lg transition"
            >
              GitHub
            </a>
          </div>
        </div>
        <div className="flex flex-col h-full bg-slate-900 border border-gray-700 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 transition duration-300">

          <img
            src={ecommerceImage}
            alt="MyStore E-commerce App"
            className="w-full h-48 object-cover rounded-lg mb-6"
          />

          <h3 className="text-2xl font-bold mb-3 text-blue-400">
            MyStore E-commerce
          </h3>

          <p className="mb-4">
            A responsive e-commerce application built with React
            and Tailwind CSS. Users can browse products, view
            product details, and manage their shopping cart.
          </p>

          <p className="font-semibold mb-4">
            React • Tailwind CSS • Context API • API
          </p>

          <div className="flex gap-4 mt-auto pt-4">
            <a
              href="https://mystore-ecommerce-bay.vercel.app"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/jossyfab/mystore-ecommerce"
              className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-4 py-2 rounded-lg transition"
            >
              GitHub
            </a>
          </div>

        </div>
        {/* Contact Form Project */}
        <div className="flex flex-col h-full bg-slate-900 border border-gray-700 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 transition duration-300">

          <img
            src={validationAppImage}
            alt="Contact Form App"
            className="w-full h-48 object-cover rounded-lg mb-6"
          />

          <h3 className="text-2xl font-bold mb-3 text-blue-400">
            Validation App
          </h3>

          <p className="mb-4">
            A responsive validation app built with React and Tailwind CSS,
            featuring controlled inputs and validation messages for
            required fields.
          </p>

          <p className="font-semibold mb-4">
            React • Tailwind CSS • useState • Form Validation
          </p>

          <div className="flex gap-4 mt-auto pt-4">
            <a
              href="https://validation-app-3m5v.vercel.app"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Live Demo
            </a>

            <a
               href="https://github.com/jossyfab/validation-app"
                target="_blank"
                rel="noopener noreferrer"
              className="border border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-4 py-2 rounded-lg transition"
            >
              GitHub
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;