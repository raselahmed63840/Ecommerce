import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import { HiCheckCircle } from "react-icons/hi";
import { useState } from "react";

const GetInvolved = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interests: [],
    commitment: "",
    message: "",
  });

  const interests = [
    "Climate Action",
    "Education",
    "Health & Wellness",
    "Women Empowerment",
    "Clean Water",
    "Youth Leadership",
  ];

  const handleCheckboxChange = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for joining! We will be in touch shortly.");
    setFormData({
      name: "",
      email: "",
      interests: [],
      commitment: "",
      message: "",
    });
  };

  const ways = [
    {
      title: "Volunteer",
      description:
        "Dedicate your time and skills to make a direct impact in your community.",
      icon: "🤝",
    },
    {
      title: "Donate",
      description:
        "Financial support helps us scale initiatives and reach more people in need.",
      icon: "💝",
    },
    {
      title: "Advocate",
      description:
        "Spread awareness and amplify our message through your networks.",
      icon: "📢",
    },
    {
      title: "Partner",
      description:
        "Organizations can collaborate with us to create greater collective impact.",
      icon: "🤝",
    },
    {
      title: "Lead an Initiative",
      description:
        "Start your own local movement and lead change in your community.",
      icon: "⭐",
    },
    {
      title: "Join Our Community",
      description:
        "Connect with thousands of change-makers and stay updated on our work.",
      icon: "🌍",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="Get Involved"
        subtitle="Join our global movement and create the change you want to see"
        ctaText="Explore Ways to Contribute"
        ctaLink="#ways-to-help"
      />

      {/* Ways to Help */}
      <section id="ways-to-help" className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Ways to Make an Impact
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ways.map((way, idx) => (
              <motion.div
                key={way.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{way.icon}</div>
                <h3 className="text-xl font-bold text-dark mb-3">
                  {way.title}
                </h3>
                <p className="text-gray-600">{way.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-4 text-center"
          >
            Ready to Join?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg mb-12"
          >
            Fill out the form below and let us know how you'd like to contribute
            to our movement.
          </motion.p>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-light rounded-lg p-8 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Areas of Interest */}
            <div>
              <label className="block text-gray-700 font-semibold mb-4">
                Areas of Interest
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {interests.map((interest) => (
                  <label
                    key={interest}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.interests.includes(interest)}
                      onChange={() => handleCheckboxChange(interest)}
                      className="w-5 h-5 accent-primary"
                    />
                    <span className="text-gray-700">{interest}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Commitment Level */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                How Much Time Can You Commit?
              </label>
              <select
                value={formData.commitment}
                onChange={(e) =>
                  setFormData({ ...formData, commitment: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors"
              >
                <option value="">Select an option</option>
                <option value="1-5 hours/month">1-5 hours per month</option>
                <option value="5-10 hours/month">5-10 hours per month</option>
                <option value="10+ hours/month">10+ hours per month</option>
                <option value="Full-time">Full-time involvement</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Tell Us About Yourself
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Share your background, why you're interested in our movement, and any relevant experience..."
              ></textarea>
            </div>

            {/* Privacy */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="privacy"
                required
                className="w-5 h-5 accent-primary mt-1"
              />
              <label htmlFor="privacy" className="text-gray-700 text-sm">
                I agree to the privacy policy and consent to receive updates
                about our initiatives
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full bg-primary hover:bg-secondary text-white font-bold py-3 rounded-lg transition-colors duration-200"
            >
              Submit & Join the Movement
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-6">
            {[
              {
                q: "Do I need any special skills or experience to volunteer?",
                a: "No! We welcome people from all backgrounds. There are opportunities for everyone, regardless of skill level.",
              },
              {
                q: "Can I volunteer remotely?",
                a: "Absolutely! Many of our programs offer remote participation. Let us know your preference in the form.",
              },
              {
                q: "How often can I volunteer?",
                a: "You can contribute as much or as little as your schedule allows. From occasional participation to regular involvement, all help is valuable.",
              },
              {
                q: "Is there a minimum donation amount?",
                a: "No minimum! Every contribution, no matter the size, helps us create impact. You can also volunteer your time instead.",
              },
              {
                q: "How can I track the impact of my contribution?",
                a: "We provide regular updates to our community members about program progress and impact metrics.",
              },
            ].map((faq, idx) => (
              <motion.details
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="bg-white rounded-lg p-6 cursor-pointer"
              >
                <summary className="font-bold text-dark text-lg flex items-center gap-2 hover:text-primary transition-colors">
                  <span className="text-2xl">+</span>
                  {faq.q}
                </summary>
                <p className="text-gray-600 mt-4 ml-8">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
