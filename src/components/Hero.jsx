import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay },
  }),
};

const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '4.2M', label: 'Events / day' },
  { value: '<50ms', label: 'Avg latency' },
];

export default function Hero() {
  return (
    <section className="hero-section d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-12 col-lg-6">
            <motion.span
              className="badge-pill mb-3 d-inline-block"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              ⚡ Now in public beta
            </motion.span>

            <motion.h1
              className="hero-title"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
            >
              Analytics that
              <br />
              <span className="gradient-text">move with you</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
            >
              Pulse Analytics turns raw event streams into real-time insights —
              no data warehouse required. Ship faster, iterate smarter.
            </motion.p>

            <motion.div
              className="d-flex flex-wrap gap-3"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
            >
              <a href="#contact" className="btn-primary-custom">
                Start for free
              </a>
              <a href="#pricing" className="btn-ghost-custom">
                See pricing
              </a>
            </motion.div>
          </div>

          <div className="col-12 col-lg-6">
            <motion.div
              className="dashboard-mockup"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
            >
              <div className="mockup-bar">
                <span /><span /><span />
              </div>
              <div className="mockup-body">
                <div className="mockup-chart">
                  {[60, 80, 45, 90, 70, 95, 55, 85, 75, 100].map((h, i) => (
                    <motion.div
                      key={i}
                      className="mockup-bar-item"
                      style={{ height: `${h}%` }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.4 + i * 0.06, duration: 0.4 }}
                    />
                  ))}
                </div>
                <div className="mockup-metrics">
                  {stats.map((s) => (
                    <div key={s.label} className="mockup-metric">
                      <div className="mockup-metric-value">{s.value}</div>
                      <div className="mockup-metric-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="row stats-row mt-5 gy-3"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          {stats.map((s) => (
            <div key={s.label} className="col-4 text-center">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
