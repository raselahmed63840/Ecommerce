import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import { HiCheckCircle } from "react-icons/hi";

const About = () => {
  const team = [
    {
      name: "John Smith",
      role: "Founder & CEO",
      bio: "Visionary leader with 15+ years in global development",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "Sarah Johnson",
      role: "Head of Initiatives",
      bio: "Passionate advocate for sustainable change",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      name: "Michael Chen",
      role: "Director of Operations",
      bio: "Expert in scaling social impact programs",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      name: "Emma Davis",
      role: "Community Manager",
      bio: "Building meaningful connections globally",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
  ];

  const timeline = [
    { year: "2015", event: "Movement founded with a vision for global change" },
    { year: "2017", event: "Launched first major initiative in 5 countries" },
    { year: "2019", event: "Expanded to 25 countries with 50K+ members" },
    { year: "2022", event: "Reached 100K+ community members worldwide" },
    { year: "2024", event: "Established partnerships with 100+ organizations" },
    { year: "2025", event: "Present: 50+ countries and growing" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="About Our Movement"
        subtitle="Discover the story, mission, and people behind MoveOn Global"
        ctaText="Explore More"
        ctaLink="#our-story"
      />

      {/* Our Story */}
      <section id="our-story" className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              MoveOn Global was born from a simple yet powerful belief: that
              ordinary people can create extraordinary change. Founded in 2015,
              our movement began with a small group of passionate individuals
              who saw the disconnect between global challenges and community
              action.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Over the past decade, we've grown into a thriving global community
              of change-makers, activists, and dedicated individuals united by a
              common purpose. What started as a vision has become a reality,
              transforming communities and creating measurable impact in over 50
              countries.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Today, we continue to evolve, innovate, and scale our impact while
              remaining true to our core values of compassion, inclusivity, and
              accountability.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower global communities through inclusive movements,
                innovative solutions, and collective action that addresses the
                world's most pressing challenges while creating opportunities
                for sustainable development.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg p-8"
            >
              <h3 className="text-2xl font-bold text-dark mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                A world where every individual has the power and opportunity to
                create positive change, where communities thrive, and where
                global challenges are met with united, compassionate, and
                innovative solutions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Our Journey
          </motion.h2>

          <div className="space-y-8">
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`flex items-center gap-6 ${idx % 2 === 1 ? "flex-row-reverse" : ""}`}
              >
                <div className="flex-1">
                  <div className="bg-primary text-white rounded-full w-24 h-24 flex items-center justify-center font-bold text-xl">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 bg-light rounded-lg p-6">
                  <p className="text-lg text-gray-700 font-medium">
                    {item.event}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            Meet Our Leadership
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-dark mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Deep Dive */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-dark mb-12 text-center"
          >
            What We Stand For
          </motion.h2>

          <div className="space-y-6">
            {[
              "Inclusivity - We believe every voice matters and welcome diverse perspectives",
              "Accountability - We measure our impact and remain transparent with our community",
              "Innovation - We embrace creativity to solve complex global challenges",
              "Sustainability - We build programs designed for long-term, lasting change",
              "Compassion - We lead with empathy and care in all our work",
              "Collaboration - We believe in the power of partnership and collective wisdom",
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="flex items-center gap-4 bg-light rounded-lg p-6"
              >
                <HiCheckCircle className="text-primary text-3xl flex-shrink-0" />
                <p className="text-lg text-gray-700">{value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
