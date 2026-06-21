"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/button-link";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-apv-blue text-white">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/pv-elite.png')] bg-cover bg-center"
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 28, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-apv-blue/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-apv-blue/80 via-apv-blue/45 to-apv-blue/20" />

      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-red-200"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            Australian Pressure Vessel Compliance
          </motion.p>
          <motion.h1
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          >
            Pressure Vessel Compliance You Can Trust
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-blue-100"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
          >
            Independent engineering review, design verification and compliance support throughout Australia.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-4 sm:flex-row"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.75, ease: "easeOut" }}
          >
            <ButtonLink href="/contact">Get a Quote</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact Us
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
