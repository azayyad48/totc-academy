import React from 'react'
import Navbar from '../components/shared/Navbar'
import Hero from '../components/landing/Hero'
import Statistics from '../components/landing/Statistics'
import AllInOne from '../components/landing/AllInOne'
import CategoryCards from '../components/landing/CategoryCards'
import AudienceSection from '../components/landing/AudienceSection'
import Features from '../components/landing/Features'
import ToolsSection from '../components/landing/ToolsSection'
import AssessmentsSection from '../components/landing/AssessmentsSection'
import ClassManagementSection from '../components/landing/ClassManagementSection'
import DiscussionsSection from '../components/landing/DiscussionsSection'
import ExploreCourses from '../components/landing/ExploreCourses'
import Testimonials from '../components/landing/Testimonials'
import LatestNews from '../components/landing/LatestNews'
import Footer from '../components/shared/Footer'



const Landing = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Statistics />
      <AllInOne />
      <CategoryCards />
      <AudienceSection />
      <Features />
      <ToolsSection />
      <AssessmentsSection />
      <ClassManagementSection />
      <DiscussionsSection />
      <ExploreCourses />
      <Testimonials />
      <LatestNews />
      <Footer />
      
      
    </div>
  )
}

export default Landing
