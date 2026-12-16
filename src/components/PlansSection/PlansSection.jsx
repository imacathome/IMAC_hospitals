import React from 'react';
import Link from 'next/link';
import './PlansSection.css';
import { IconCheck } from '@/components/Icons';
import { HOME_PLANS } from '@/data/siteData';

export default function PlansSection({
  eyebrow = 'Care plans',
  title = 'Choose the plan that fits',
  plans
}) {
  const plansToRender = plans || HOME_PLANS;

  return (
    <section className="sec mist">
      <div className="w">
        <div className="head c">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>Transparent, upfront pricing. Your coordinator shares an exact quote after a free assessment.</p>
        </div>

        <div className="grid g3">
          {plansToRender.map((plan, i) => {
            const isHighlighted = plan.isFeatured || (plansToRender.length === 3 && i === 1);

            return (
              <div
                key={plan.name}
                className={`plan ${isHighlighted ? 'hl' : ''}`}
              >
                {isHighlighted && (
                  <span className="pill">Most chosen</span>
                )}

                <h3>{plan.name}</h3>
                <p>{plan.desc}</p>

                <ul>
                  {plan.features.map((feat, idx) => (
                    <li key={idx}>
                      <IconCheck />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="quote">Price on request</div>

                <Link
                  href="/contact-us"
                  className={`btn ${isHighlighted ? 'p' : 's'}`}
                >
                  Get a quote
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
