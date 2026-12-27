import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import CoachingBanner from "../components/shared/CoachingBanner";
import WelcomeSection from "../components/courses/WelcomeSection";
import CategorySection from "../components/courses/CategorySection";
import CourseSection from "../components/courses/CourseSection";

const Courses = () => (
  <>
    <Navbar isLoggedIn />
    <main>
      <WelcomeSection />
      <CategorySection />
      <CourseSection title="Recommended for you" tinted slider />
      <CourseSection title="Get choice of your course" />
      <CoachingBanner />
      <CourseSection title="The course in personal development" />
      <CourseSection title="Students are viewing" tinted />
      <Footer />
    </main>
  </>
);

export default Courses;