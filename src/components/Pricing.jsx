import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    description: 'Perfect for side projects and experiments.',
    features: ['Up to 50k events/mo', '3 dashboards', 'Community support', '7-day data retention'],
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 49,
    annual: 39,
    description: 'For growing teams that need more power.',
    features: ['Up to 5M events/mo', 'Unlimited dashboards', 'Priority support', '90-day data retention', 'Custom alerts'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    monthly: 199,
    annual: 159,
    description: 'Dedicated infrastructure and SLA guarantees.',
    features: ['Unlimited events', 'Unlimited dashboards', 'Dedicated support', '1-year data retention', 'Custom alerts', 'SSO & SAML'],
    highlighted: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function AnimatedPrice({ value }) {
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.25 }}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  );
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <motion.div
          className="section-header text-center mb-5"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="section-tag">Pricing</span>
          <h2 className="section-title">Simple, transparent pricing</h2>
          <p className="section-subtitle">No hidden fees. Upgrade or downgrade at any time.</p>

          <div className="toggle-wrapper d-inline-flex align-items-center gap-3 mt-4">
            <span className={!isAnnual ? 'toggle-label active' : 'toggle-label'}>Monthly</span>
            <button
              className={`toggle-btn ${isAnnual ? 'toggled' : ''}`}
              onClick={() => setIsAnnual((v) => !v)}
              aria-label="Switch billing period"
            >
              <span className="toggle-thumb" />
            </button>
            <span className={isAnnual ? 'toggle-label active' : 'toggle-label'}>
              Annual <span className="save-badge">Save 20%</span>
            </span>
          </div>
        </motion.div>

        <div className="row gy-4 justify-content-center">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className="col-12 col-md-6 col-lg-4"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`pricing-card ${plan.highlighted ? 'pricing-card--highlight' : ''}`}>
                {plan.highlighted && <div className="popular-badge">Most popular</div>}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <span className="price-amount">
                    <AnimatedPrice value={isAnnual ? plan.annual : plan.monthly} />
                  </span>
                  <span className="price-period">/mo</span>
                </div>
                <p className="plan-desc">{plan.description}</p>
                <ul className="plan-features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className="feature-check">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={plan.highlighted ? 'btn-primary-custom w-100 text-center d-block' : 'btn-ghost-custom w-100 text-center d-block'}
                >
                  {plan.monthly === 0 ? 'Get started free' : 'Start trial'}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
