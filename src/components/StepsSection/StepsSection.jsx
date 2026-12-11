import React from 'react';
import './StepsSection.css';
import { HOW_IT_WORKS_STEPS } from '@/data/siteData';
import { getIcon } from '@/components/Icons';

export default function StepsSection({
  title = 'Care starts in four simple steps',
  eyebrow = 'How it works',
  customSteps,
  variant = 'light'
}) {
  const stepsToRender = customSteps || HOW_IT_WORKS_STEPS;
  const isDark = variant === 'dark';

  return (
    <section className={`sec ${isDark ? 'dark' : 'white'}`}>
      <div className="w">
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>

        {isDark ? (
          <div className="steps-dark-grid">
            {stepsToRender.map((step, i) => (
              <div key={i} className="step-dark-card">
                <div className="step-dark-top">
                  <div className="step-dark-icon">
                    {getIcon(step.icon || ['phone', 'file', 'home', 'pulse'][i % 4])}
                  </div>
                  <span className="step-dark-num" aria-hidden="true">
                    {step.step || i + 1}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="steps">
            {stepsToRender.map((step, i) => (
              <div key={i} className="step">
                <div className="n">{step.step || i + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
