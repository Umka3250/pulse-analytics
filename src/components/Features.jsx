import { motion } from 'framer-motion';

const features = [
  {
    icon: '⚡',
    title: 'Real-time ingestion',
    desc: 'Events land in your dashboard in under 50ms. No batch jobs, no lag.',
  },
  {
    icon: '🔍',
    title: 'Instant query',
    desc: 'Query billions of events with a SQL-like syntax — results in seconds.',
  },
  {
    icon: '📊',
    title: 'Smart dashboards',
    desc: 'Drag-and-drop widgets. Share links. Embed anywhere.',
  },
  {
    icon: '🔔',
    title: 'Anomaly alerts',
    desc: 'ML-powered detection sends alerts to Slack, PagerDuty, or email.',
  },
  {
    icon: '🔒',
    title: 'SOC 2 compliant',
    desc: 'Your data is encrypted at rest and in transit. We never sell it.',
  },
  {
    icon: '🌍',
    title: 'Global edge network',
    desc: '17 PoPs worldwide ensure <50ms ingestion from any continent.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Features() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <motion.div
          className="section-header text-center mb-5"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="section-tag">Features</span>
          <h2 className="section-title">Everything you need to ship faster</h2>
          <p className="section-subtitle">Built for engineering teams who don't want to babysit their analytics stack.</p>
        </motion.div>

        <div className="row gy-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="col-12 col-sm-6 col-lg-4"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: (i % 3) * 0.1 }}
            >
              <div className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
