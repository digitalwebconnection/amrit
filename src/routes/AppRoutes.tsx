import React, { lazy, Suspense } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';

// Route-level lazy imports of main page files only
const Home = lazy(() => import('../pages/Home/Home'));
const About = lazy(() => import('../pages/About/About'));
const Shop = lazy(() => import('../pages/Shop/Shop'));
const ProductDetail = lazy(() => import('../pages/ProductDetail/ProductDetail'));
const Gallery = lazy(() => import('../pages/Gallery/Gallery'));
const Career = lazy(() => import('../pages/Career/Career'));
const Blog = lazy(() => import('../pages/Blog/Blog'));
const BlogPost = lazy(() => import('../pages/BlogPost/BlogPost'));
const Category = lazy(() => import('../pages/Category/Category'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const City = lazy(() => import('../pages/City/City'));
const Terms = lazy(() => import('../pages/Legal/Terms'));
const Privacy = lazy(() => import('../pages/Legal/Privacy'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

interface AppRoutesProps {
  onOpenContact: (productName?: string) => void;
}

const CITY_ROUTE_PREFIX = 'adani-solar-partner-in-';

const RootSlugRoute: React.FC<{ onOpenContact: (productName?: string) => void }> = ({
  onOpenContact,
}) => {
  const { postSlug } = useParams<{ postSlug: string }>();
  if (postSlug?.startsWith(CITY_ROUTE_PREFIX)) {
    const citySlug = postSlug.slice(CITY_ROUTE_PREFIX.length);
    return <City citySlug={citySlug} onOpenContact={onOpenContact} />;
  }
  return <BlogPost onOpenContact={() => onOpenContact()} />;
};

export const AppRoutes: React.FC<AppRoutesProps> = ({ onOpenContact }) => {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#203A96] border-t-[#F18223] rounded-full animate-spin" />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Loading Amrit Electricals...
            </span>
          </div>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home onOpenContact={onOpenContact} />} />
        <Route path="/about-us" element={<About onOpenContact={onOpenContact} />} />
        <Route path="/shop" element={<Shop onOpenContact={onOpenContact} />} />
        <Route path="/product/:id" element={<ProductDetail onOpenContact={onOpenContact} />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/career" element={<Career />} />
        <Route path="/news" element={<Blog />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/terms-of-service" element={<Terms />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/:postSlug" element={<RootSlugRoute onOpenContact={onOpenContact} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
