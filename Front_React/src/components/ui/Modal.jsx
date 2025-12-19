import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ isOpen, onClose, title, children, width = "max-w-lg" }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* фон */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* окно */}
          <motion.div
            className={`relative bg-white rounded-2xl shadow-xl p-6 z-10 w-full ${width}`}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.25 }}
          >
            {/* Заголовок */}
            {title && (
              <h2 className="text-xl font-semibold mb-4">
                {title}
              </h2>
            )}

            {/* Контент формы */}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
