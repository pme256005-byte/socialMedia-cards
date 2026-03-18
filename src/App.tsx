/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Twitter, Linkedin, Youtube, ArrowRight } from "lucide-react";

const SocialCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="relative group bg-white border border-black p-8 rounded-[2rem] flex flex-col items-center text-center transition-all duration-300 hover:bg-black hover:text-white w-full max-w-[300px]"
    >
      {/* Icon Container */}
      <div className="absolute -top-6 bg-white border border-black p-4 rounded-full group-hover:bg-black transition-colors duration-300">
        <Icon className="w-8 h-8 text-black group-hover:text-white" />
      </div>

      <div className="mt-8 space-y-4">
        <h3 className="text-2xl font-bold tracking-tight uppercase">{title}</h3>
        <p className="text-sm opacity-60 leading-relaxed">
          {description}
        </p>
        
        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest border-b border-current pb-1 mt-4"
        >
          More Info <ArrowRight className="w-3 h-3" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col items-center justify-center p-6 font-sans">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-4xl md:text-5xl font-black text-black mb-16 text-center uppercase tracking-tighter"
      >
        Social Media <span className="italic font-light">Connect</span>
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-6xl justify-items-center">
        <SocialCard
          icon={Twitter}
          title="Twitter"
          description="Join the conversation and stay updated with the latest trends and news."
        />
        <SocialCard
          icon={Linkedin}
          title="LinkedIn"
          description="Build your professional network and discover new career opportunities."
        />
        <SocialCard
          icon={Youtube}
          title="YouTube"
          description="Explore high-quality video content and share your stories with the world."
        />
      </div>
    </div>
  );
}
