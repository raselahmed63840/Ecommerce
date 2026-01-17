import { motion } from "framer-motion";

export default function CTAButton({
  text,
  onClick,
  variant = "primary",
  size = "md",
}) {
  const baseStyles =
    "font-bold rounded-lg transition-colors duration-200 inline-flex items-center gap-2";

  const variantStyles = {
    primary: "bg-primary hover:bg-secondary text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-dark",
    accent: "bg-accent hover:bg-red-700 text-white",
    outline:
      "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`}
    >
      {text}
    </motion.button>
  );
}
