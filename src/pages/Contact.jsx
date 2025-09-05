import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact | Hill Resort</title>
        <meta
          name="description"
          content="Get in touch with Hill Resort for bookings, inquiries, or special requests. Located in Darjeeling, India."
        />
      </Helmet>

      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-600 mb-4">Hill Resort, Darjeeling, India</p>
          <p className="text-gray-600 mb-4">📞 +91 98765 43210</p>
          <p className="text-gray-600">✉️ info@hillresort.com</p>

          <iframe
            src="https://maps.google.com/maps?q=darjeeling&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-64 mt-6 rounded-lg"
            loading="lazy"
          />
        </div>

        {/* Contact Form */}
        <div>
          <form className="space-y-4 bg-white shadow-md rounded-xl p-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-lg px-4 py-2"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border rounded-lg px-4 py-2"
            />
            <textarea
              placeholder="Your Message"
              className="w-full border rounded-lg px-4 py-2 h-32"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
