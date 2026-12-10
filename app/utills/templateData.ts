import templateData from "@/app/data/template.json";

const common: any = (templateData as any).common ?? {};
const sections: any =
  (templateData as any).categories?.Realestate?.sections ?? {};

export const siteData: any = {
  brand: common.Header?.brand ?? {},
  metadata: common.Metadata ?? {},
  logo: common.Header?.logo ?? {},
  loading: common.Header?.loading ?? {},
  breadcrumb: common.Header?.breadcrumb ?? {},
  hero: sections.Banner ?? {},
  pageHeroes: sections.PageBanner ?? {},
  navigation: common.Header?.navigation ?? {},
  footer: common.Footer ?? {},
};

export const footerData: any = {
  footer: common.Footer ?? {},
};

export const homeData: any = {
  about: sections.AboutStory ?? {},
  projectSec: {
    section: {
      id: "projects",
      background: "#13171d",
      eyebrow: sections.ProjectCatalog?.section?.Eyebrow ?? "Our Projects",
      title: sections.ProjectCatalog?.section?.title ?? "Featured",
      highlight: sections.ProjectCatalog?.section?.accent ?? "Projects",
      maxWidth: "1440px",
    },
    slider: {
      loop: true,
      keyboardEnabled: true,
      speed: 600,
      slidesPerView: 1,
    },
    navigation: {
      previousLabel: sections.ProjectCatalog?.section?.prevPageLabel ?? "Previous project",
      nextLabel: sections.ProjectCatalog?.section?.nextPageLabel ?? "Next project",
      buttonText: sections.ProjectCatalog?.section?.buttonLabel ?? "View Project",
      showPagination: true,
      paginationAriaLabel: sections.ProjectCatalog?.section?.paginationAriaLabel ?? "Project slides",
      slideAriaPrefix: sections.ProjectCatalog?.section?.pagePrefix ?? "Slide",
    },
    projects: (sections.ProjectCatalog?.projects ?? []).map((p: any) => ({
      id: p.id,
      image: p.image,
      imageAlt: p.imageAlt ?? p.title ?? "Project image",
      eyebrow: p.category ?? "",
      title: p.title ?? "",
      text: p.description ?? "",
      href: `/projects/${p.id}`,
    })),
  },
  whyChooseUs: sections.WhyChooseUs ?? {},
  process: sections.WorkProcess ?? {},
  blog: sections.BlogListing?.section ?? {},
  statsSection: sections.Stats?.statsSection ?? {},
  stats: sections.Stats?.stats ?? [],
  testimonialSec: sections.Testimonial ?? {},
  visualizationSlides: sections.Banner?.visualizationSlides ?? [],
};

export const blogData: any = sections.BlogListing ?? {
  section: {},
  blogs: [],
  posts: [],
};

export const contactData: any = sections.ContactDetails ?? {};

export const galleryData: any = sections.GalleryCollection ?? {
  section: {},
  modal: {},
  categories: [],
  items: [],
};

export const projectsData: any = sections.ProjectCatalog ?? {
  section: {},
  showcase: {},
  projects: [],
};

export const servicesData: any = sections.ServiceListing ?? {
  section: {},
  detail: {},
  items: [],
  defaultSteps: [],
};

export const teamData: any = sections.TeamMembers ?? {
  section: {},
  sectionDescription: "",
  members: [],
};

export default templateData;
