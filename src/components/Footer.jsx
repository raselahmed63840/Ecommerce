import { motion } from "framer-motion";
import {
  HiFacebook,
  HiTwitter,
  HiInstagram,
  HiLinkedin,
  HiMail,
  HiPhone,
} from "react-icons/hi";

export default function Footer() {
  const footerSections = [
    {
      title: "About",
      links: ["Our Story", "Team", "Careers", "Press"],
    },
    {
      title: "Resources",
      links: ["Blog", "Documentation", "FAQ", "Support"],
    },
    {
      title: "Legal",
      links: [
        "Privacy Policy",
        "Terms & Conditions",
        "Cookie Policy",
        "Accessibility",
      ],
    },
  ];

  const socialLinks = [
    { icon: HiFacebook, url: "#", label: "Facebook" },
    { icon: HiTwitter, url: "#", label: "Twitter" },
    { icon: HiInstagram, url: "#", label: "Instagram" },
    { icon: HiLinkedin, url: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-2xl font-bold">MoveOn</span>
            </div>
            <p className="text-gray-400">
              Building a global movement for positive change.
            </p>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <h3 className="font-bold text-lg mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact & Social */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Contact Info */}
            <div>
              <h3 className="font-bold text-lg mb-4">Contact Us</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <HiMail className="text-primary text-xl" />
                  <span>contact@moveon.global</span>
                </div>
                <div className="flex items-center gap-3">
                  <HiPhone className="text-primary text-xl" />
                  <span>+1 (346) 646-5466</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-bold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="text-2xl text-gray-400 hover:text-primary transition-colors"
                    title={social.label}
                  >
                    <social.icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2025-2026 MoveOn Global. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
