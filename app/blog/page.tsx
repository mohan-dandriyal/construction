import BlogSection from "../component/blog/BlogSection"
import InnerPageHeroSection from "../component/InnerPageHeroSection"
import { siteData } from "@/app/utills/templateData";function Blog() {
    return (
        <div>
            <InnerPageHeroSection
                title={siteData.pageHeroes.blog.title}
                image={siteData.pageHeroes.blog.image}
                curentPage={siteData.pageHeroes.blog.currentPage}
            />

            <BlogSection />

        </div>
    )
}

export default Blog
