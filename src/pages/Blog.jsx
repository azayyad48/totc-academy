import Navbar from "../components/shared/Navbar";
import BlogHero from "../components/blog/BlogHero";
import ReadingList from "../components/blog/ReadingList";
import RelatedBlogs from "../components/shared/RelatedBlogs";
import MarketingArticles from "../components/blog/MarketingArticles";


const Blog = () => {
  return (
    <div>
      <Navbar isLoggedIn />
      <BlogHero />
      <ReadingList />
      <RelatedBlogs />
      <MarketingArticles />
    </div>
  );
};

export default Blog;
