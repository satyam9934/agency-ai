import React from 'react'
import assets from '../assets/assets'
import { Title } from './Title'
import { ServiceCard } from './ServiceCard'

export const Services = () => {

  const servicedata = [
    {
      title: 'Advertising',
      desc: 'We turn bold ideas into powerful digital solutions that connect and engage.',
      icon: assets.ads_icon,
    },
    {
      title: 'Content Marketing',
      desc: 'We help you execute your marketing plan with clarity and impact.',
      icon: assets.marketing_icon,
    },
    {
      title: 'Content Writing',
      desc: 'We create compelling content that drives results and builds trust.',
      icon: assets.content_icon,
    },
    {
      title: 'Social Media',
      desc: 'We build a strong social media presence and engage your audience.',
      icon: assets.social_icon,
    },
  ]

  return (
    <div
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >

      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -left-70 -z-1 dark:hidden"
      />

      <Title
        title="How can we help"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <div className="grid gap-2 sm:grid-cols-2">
        {servicedata.map((service, index) => (
          <ServiceCard
            key={index}
            service={service}
            index={index}
          />
        ))}
      </div>

    </div>
  )
}
