import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import { Link } from "react-router-dom";
import { HiPlayCircle } from "react-icons/hi";

const Initiatives = () => {
  const initiatives = [
    {
      id: 1,
      title: "Climate Action Initiative",
      category: "Environment",
      description:
        "Leading the fight against climate change through education, advocacy, and grassroots action.",
      longDescription:
        "Our Climate Action Initiative tackles one of the most pressing challenges of our time. We work with communities, governments, and organizations to implement sustainable solutions, promote renewable energy, and protect our planet for future generations.",
      image:
        "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=400&fit=crop",
      status: "Active",
      impact: "500K+ Trees Planted",
      members: "25K+",
      countries: 35,
    },
    {
      id: 2,
      title: "Education for All",
      category: "Education",
      description:
        "Providing quality education to underserved communities globally.",
      longDescription:
        "We believe education is the foundation for lasting change. Our Education for All initiative provides scholarships, learning resources, and mentorship to students in underserved communities across the globe.",
      image:
        "https://images.unsplash.com/photo-1427504494785-cdec3f50a042?w=800&h=400&fit=crop",
      status: "Active",
      impact: "50K+ Students",
      members: "15K+",
      countries: 28,
    },
    {
      id: 3,
      title: "Health & Wellness Movement",
      category: "Health",
      description:
        "Supporting healthcare initiatives and wellness programs worldwide.",
      longDescription:
        "We address health disparities by providing access to quality healthcare, mental health support, and wellness programs for vulnerable populations worldwide.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=400&fit=crop",
      status: "Active",
      impact: "100K+ Lives",
      members: "12K+",
      countries: 22,
    },
    {
      id: 4,
      title: "Women Empowerment Initiative",
      category: "Social Justice",
      description:
        "Empowering women and girls through education, economic opportunities, and advocacy.",
      longDescription:
        "Our Women Empowerment Initiative focuses on gender equality, providing vocational training, microfinance, and leadership development to women in developing regions.",
      image:
        "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=800&h=400&fit=crop",
      status: "Active",
      impact: "30K+ Women",
      members: "8K+",
      countries: 18,
    },
    {
      id: 5,
      title: "Clean Water Project",
      category: "Access to Water",
      description:
        "Ensuring access to clean water and sanitation for communities in need.",
      longDescription:
        "We build sustainable water systems and promote hygiene awareness to communities lacking access to clean water, preventing diseases and improving quality of life.",
      image:
        "https://images.unsplash.com/photo-1559207153-641c0c8e3f1c?w=800&h=400&fit=crop",
      status: "Active",
      impact: "200K+ People",
      members: "6K+",
      countries: 15,
    },
    {
      id: 6,
      title: "Youth Leadership Program",
      category: "Leadership",
      description:
        "Developing the next generation of change-makers and leaders.",
      longDescription:
        "We invest in young people through mentorship, skills training, and opportunities to lead their own change initiatives in their communities.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop",
      status: "Active",
      impact: "10K+ Youth",
      members: "5K+",
      countries: 12,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title="Our Initiatives"
        subtitle="Explore the movements and programs driving global change"
        ctaText="Get Involved"
        ctaLink="/get-involved"
      />

      {/* Initiatives Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
              Active Initiatives
            </h2>
            <p className="text-gray-600 text-lg">
              Join our diverse programs making a real difference across the
              globe
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initiatives.map((initiative, idx) => (
              <motion.div
                key={initiative.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={initiative.image}
                    alt={initiative.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {initiative.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {initiative.status}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-dark mb-2">
                    {initiative.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {initiative.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6 py-4 border-y border-gray-200">
                    <div className="text-center">
                      <p className="text-primary font-bold text-lg">
                        {initiative.countries}+
                      </p>
                      <p className="text-sm text-gray-600">Countries</p>
                    </div>
                    <div className="text-center">
                      <p className="text-primary font-bold text-lg">
                        {initiative.members}
                      </p>
                      <p className="text-sm text-gray-600">Members</p>
                    </div>
                    <div className="text-center">
                      <p className="text-primary font-bold">
                        {initiative.impact}
                      </p>
                      <p className="text-sm text-gray-600">Impact</p>
                    </div>
                  </div>

                  {/* Link */}
                  <Link
                    to={`/initiatives/${initiative.id}`}
                    className="text-primary hover:text-secondary font-bold flex items-center gap-2 transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Ready to Make a Difference?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg mb-8 opacity-90"
          >
            Join thousands of change-makers worldwide and become part of the
            movement
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/get-involved"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-light transition-colors duration-200"
            >
              Join Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Initiatives;
