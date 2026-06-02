import { Link } from "react-router-dom";
import { FaClock, FaCrown } from "react-icons/fa";
import { motion } from "framer-motion";

export default function PaymentPending() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 text-center"
      >
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-yellow-500/10 border border-yellow-400/20 flex items-center justify-center text-yellow-300">
            <FaClock size={26} />
          </div>
        </div>

        <h1 className="mt-6 text-3xl font-black text-white">
          Pago en proceso
        </h1>

        <p className="mt-4 text-zinc-400 leading-relaxed">
          Estamos esperando la confirmación de MercadoPago. Esto puede tardar unos segundos.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            to="/pickem"
            className="rounded-2xl bg-white px-5 py-3 font-semibold text-black hover:scale-105 transition"
          >
            Volver al Pick'em
          </Link>

          <Link
            to="/"
            className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10 transition"
          >
            Ir al inicio
          </Link>
        </div>
      </motion.div>
    </div>
  );
}