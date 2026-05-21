function Contact() {
  return (
    <section className="min-h-screen bg-slate-900 text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <h1 className="text-5xl font-bold mb-4">
            Contact Me
          </h1>

          <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full"></div>

        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div>

            <h2 className="text-3xl font-semibold text-cyan-400 mb-6">
              Get In Touch
            </h2>

            <p className="text-slate-300 leading-8 mb-8">
              I’m always open to internship opportunities,
              collaboration, and full-stack development projects.
              Feel free to contact me anytime.
            </p>

            {/* CONTACT INFO */}
            <div className="space-y-6">

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">

                <h3 className="text-cyan-400 font-semibold mb-2">
                  Email
                </h3>

                <p className="text-slate-300">
                  rishivardhankomara@gmail.com
                </p>

              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">

                <h3 className="text-cyan-400 font-semibold mb-2">
                  Phone
                </h3>

                <p className="text-slate-300">
                  7075623036
                </p>

              </div>

              <div className="bg-slate-800 border border-slate-700 p-5 rounded-xl">

                <h3 className="text-cyan-400 font-semibold mb-2">
                  Location
                </h3>

                <p className="text-slate-300">
                  Visakhapatnam
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-xl">

            <form className="space-y-6">

              <div>

                <label className="block mb-2 text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
                />

              </div>

              <div>

                <label className="block mb-2 text-slate-300">
                  Message
                </label>

                <textarea
                  rows="6"
                  placeholder="Write your message..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 outline-none focus:border-cyan-400"
                ></textarea>

              </div>

              <button
                className="w-full bg-cyan-500 hover:bg-cyan-600 py-3 rounded-xl font-semibold transition duration-300"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;