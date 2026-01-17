import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import ContactForm from "../components/ContactForm";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";

const Contact = () => {
  const contactMethods = [
    {
      icon: HiMail,
      title: "Email",
      content: "contact@moveon.global",
      description: "Send us an email and we will respond within 24 hours.",
    },
    {
      icon: HiPhone,
      title: "Phone",
      content: "+1 (346) 646-5466",
      description: "Call our team for immediate assistance.",
    },
    {
      icon: HiLocationMarker,
      title: "Address",
      content: "30 W. 26th Street, New York, NY 10010",
      description: "Visit our headquarters or regional offices.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="Get in Touch"
        subtitle="We'd love to hear from you. Let's build change together."
        ctaText="Contact Us"
        ctaLink="#contact-form"
      />

      {/* Contact Methods */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            How to Reach Us
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, idx) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
                    <method.icon className="text-primary text-3xl" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">
                  {method.title}
                </h3>
                <p className="text-lg text-primary font-semibold mb-3">
                  {method.content}
                </p>
                <p className="text-gray-600 text-sm">{method.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-form" className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-4 text-center"
          >
            Send Us a Message
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg mb-12"
          >
            Whether you have a question, partnership proposal, or just want to
            say hello, we'd love to hear from you.
          </motion.p>

          <ContactForm />
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Visit Our Offices
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden h-96"
          >
            {/* Placeholder for embedded map */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-600">
              <p className="text-xl">Interactive map will be displayed here</p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg mt-8"
          >
            We have offices and partners in major cities across 6 continents.
            Feel free to visit any of our regional offices or connect with our
            team online.
          </motion.p>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-6"
          >
            24/7 Customer Support
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg"
          >
            Our dedicated support team is here to help you around the clock. We
            typically respond to all inquiries within 24 hours.
          </motion.p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
