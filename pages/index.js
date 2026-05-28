import Navbar from '@/components/Navbar'
import TopAnnouncementBar from '@/components/TopAnnouncementBar'
import HeroSection from '@/components/HeroSection'
import React from 'react'
import TrendingDestinations from '@/components/TrendingDestinations'
import PopularTours from '@/components/PopularTours'
import Experiences from '@/components/Experiences'
import MegaSaleComponent from '@/components/MegaSaleComponent'
import CountryDeals from '@/components/CountryDeals'
import SingaporeItinerary from '@/components/SingaporeItinerary'
import TravelerMoments from '@/components/TravelerMoments'
import TestimonialSection from '@/components/TestimonialSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

function index() {
  return (
    <div>
      <TopAnnouncementBar />
      <Navbar />
      <HeroSection />
      <TrendingDestinations />
      <PopularTours />
      <Experiences />
      <MegaSaleComponent />
      <CountryDeals />
      <SingaporeItinerary />
      <TravelerMoments />
      <TestimonialSection />
      <ContactSection />
      <Footer />
    </div>
  )
}

export default index
