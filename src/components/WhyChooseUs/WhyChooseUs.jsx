import React from 'react';
import './WhyChooseUs.css';
import { IconShield, IconUsers, IconHeart, IconFile } from '@/components/Icons';
import { getImageUrl } from '@/data/siteData';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <IconShield />,
      title: 'Verified caregivers',
      desc: 'Identity, qualification and reference checks.'
    },
    {
      icon: <IconUsers />,
      title: 'Named coordinator',
      desc: 'One person you can call, every day.'
    },
    {
      icon: <IconHeart />,
      title: 'Replacement promise',
      desc: 'A new caregiver if you are not satisfied.'
    },
    {
      icon: <IconFile />,
      title: 'Upfront pricing',
      desc: 'Packages shared clearly, no surprises.'
    }
  ];

  return (
    <section className="sec white">
      <div className="w split">
        {/* Left: Stacked Images */}
        <div className="imgstack">
          <div className="ph r45">
            <img
              src={getImageUrl('home_06')}
              alt="Caregiver helping elderly patient walk safely at home"
              loading="lazy"
            />
          </div>
          <div className="ph r11">
            <img
              src={getImageUrl('home_07')}
              alt="Nurse helping senior patient take first steps at home"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: Copy & Feature Grid */}
        <div>
          <span className="eyebrow">Why families choose IMAC</span>
          <h2>Care you can check, not just trust</h2>
          <p className="lead" style={{ marginTop: 14 }}>
            We built IMAC AT HOME around the questions families ask first: who is coming, are they qualified, and what if it does not work out?
          </p>

          <div className="feat">
            {features.map((feat, index) => (
              <div key={index}>
                <span className="ib">{feat.icon}</span>
                <span>
                  <h4>{feat.title}</h4>
                  <p>{feat.desc}</p>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
