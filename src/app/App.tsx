import { Layout } from '../components/Layout';
import { CustomCursor } from '../components/CustomCursor';
import { MarqueeStrip } from '../components/MarqueeStrip';
import { Hero } from '../sections/Hero';
import { EcosystemMap } from '../sections/EcosystemMap';
import { DashboardHub } from '../sections/DashboardHub';
import { FeaturesSection } from '../sections/FeaturesSection';
import { ProductShowcase } from '../sections/ProductShowcase';
import { TestimonialsSection } from '../sections/TestimonialsSection';
import { CTASection } from '../sections/CTASection';

export default function App() {
    return (
        <>
            <CustomCursor />
            <Layout>
                <Hero />
                <MarqueeStrip />
                <FeaturesSection />
                <ProductShowcase />
                <EcosystemMap />
                <DashboardHub />
                <TestimonialsSection />
                <CTASection />
            </Layout>
        </>
    );
}
