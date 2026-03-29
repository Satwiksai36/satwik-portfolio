import { motion } from 'framer-motion';

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-4 md:px-12 max-w-7xl mx-auto flex flex-col items-center border-t border-white/5">
      <div className="flex gap-2 justify-center mb-6">
        {['bg-orange-500', 'bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-red-500'].map((color, i) => (
          <motion.div 
            key={i} 
            className={`w-2.5 h-2.5 rounded-sm transform rotate-45 ${color}`}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </div>
      <div className="text-xs text-accent-secondary font-bold tracking-[0.2em] mb-4 uppercase">04 - CONTACT</div>
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white tracking-wide">
        Let&apos;s <span className="text-accent-secondary">Connect</span>
      </h2>
      <p className="text-sm text-text-muted mb-16">Have a project? Let&apos;s solve it together.</p>

      <div className="bg-[#0c0c0c] border border-white/5 rounded-[32px] p-8 md:p-12 w-full max-w-4xl relative shadow-2xl">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-blue-300/80">Your Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                className="bg-[#111111] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-text-muted focus:outline-none focus:border-accent-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-blue-300/80">Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                className="bg-[#111111] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-text-muted focus:outline-none focus:border-accent-primary transition-colors"
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-blue-300/80">Subject</label>
            <input 
              type="text" 
              placeholder="What's this about?" 
              className="bg-[#111111] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-text-muted focus:outline-none focus:border-accent-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2 relative">
            <label className="text-sm font-medium text-blue-300/80">Message</label>
            <textarea 
              rows={4}
              placeholder="Tell me about your project..." 
              className="bg-[#111111] border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-text-muted focus:outline-none focus:border-accent-primary transition-colors resize-none"
            />
          </div>

          <button 
            type="button" 
            className="w-full mt-8 bg-linear-to-r from-accent-primary to-accent-secondary text-white font-bold text-lg py-4 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,81,47,0.3)]"
          >
            Send Message 
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </section>
  );
}
