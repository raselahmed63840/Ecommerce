import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import { HiTrendingUp, HiUsers, HiAward } from "react-icons/hi";

const Impact = () => {
  const stats = [
    {
      icon: HiUsers,
      number: "100K+",
      label: "Community Members",
      color: "text-blue-500",
    },
    {
      icon: HiTrendingUp,
      number: "50+",
      label: "Countries Reached",
      color: "text-green-500",
    },
    {
      icon: HiAward,
      number: "500+",
      label: "Active Initiatives",
      color: "text-orange-500",
    },
  ];

  const testimonials = [
    {
      name: "Maria Rodriguez",
      role: "Environmental Activist, Peru",
      text: "Thanks to MoveOn, our community was able to plant over 10,000 trees and create sustainable livelihoods for 200 families.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Ahmed Hassan",
      role: "Education Advocate, Kenya",
      text: "The Education for All initiative changed my life. Now I'm helping 50 students achieve their educational dreams.",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Priya Sharma",
      role: "Women Empowerment Leader, India",
      text: "Through this movement, 300 women in my village gained vocational training and started their own businesses.",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
  ];

  const partners = [
    "UNICEF",
    "World Health Organization",
    "The UN Foundation",
    "Global Partnership Forum",
    "Climate Action Network",
    "Education International",
  ];

  const caseStudies = [
    {
      title: "Restoring Mangrove Forests in Bangladesh",
      description:
        "Our climate initiative planted 500,000 mangrove trees, protecting 50,000 people from cyclones while creating 2,000 jobs.",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=300&fit=crop",
      impact: "Economic & Environmental",
    },
    {
      title: "Bringing Education to Rural Indonesia",
      description:
        "Built digital learning centers in 15 villages, providing quality education to 5,000+ students who previously had no access.",
      image:
        "https://images.unsplash.com/photo-1427504494785-cdec3f50a042?w=600&h=300&fit=crop",
      impact: "Education & Technology",
    },
    {
      title: "Healthcare Access in Sub-Saharan Africa",
      description:
        "Established mobile health clinics and trained 200 community health workers, serving 100,000+ people across 8 countries.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=300&fit=crop",
      impact: "Health & Wellness",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="Our Global Impact"
        subtitle="See the real change we're creating together around the world"
        ctaText="View Our Work"
        ctaLink="#our-impact"
      />

      {/* Key Stats */}
      <section id="our-impact" className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            By The Numbers
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-8 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-light rounded-full flex items-center justify-center">
                    <stat.icon className={`text-4xl ${stat.color}`} />
                  </div>
                </div>
                <h3 className={`text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.number}
                </h3>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Case Studies & Success Stories
          </motion.h2>

          <div className="space-y-12">
            {caseStudies.map((study, idx) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
              >
                {/* Image */}
                <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    {study.impact}
                  </div>
                  <h3 className="text-2xl font-bold text-dark mb-4">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {study.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Voices from Our Community
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-dark">{testimonial.name}</h4>
                    <p className="text-sm text-primary font-semibold">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 italic">{testimonial.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Our Partners & Collaborators
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partners.map((partner, idx) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="bg-light rounded-lg p-6 flex items-center justify-center h-32 hover:shadow-lg transition-shadow"
              >
                <p className="font-bold text-dark text-center text-sm">
                  {partner}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Map */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-8 text-center"
          >
            Global Presence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-gray-600 text-lg mb-12 max-w-2xl mx-auto"
          >
            Our movement spans across 6 continents, reaching communities from
            urban centers to remote villages, creating measurable impact in 50+
            countries.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-600"
          >
            <p className="text-lg">Interactive map coming soon</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
