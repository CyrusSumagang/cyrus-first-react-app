import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="text-center mt-5"><h2 className="text-5xl font-bold text-shadow-2xl ">My Hobbies</h2></div>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          <Card title="Basketball" description="I love the adrenaline of a fast break and the satisfaction of sinking a clean jump shot." buttonLabel="Click Me" buttonVariant="primary" imgSrc="/hobby1.jpg" imgAlt="Hobby1"/>
          <Card title="Pickleball" description="My newest obsession — quick rallies, friendly trash talk, and a great excuse to be outside with friends." buttonLabel="Click Me" buttonVariant="secondary" imgSrc="/hobby2.jpg" imgAlt="Hobby2"/>
          <Card title="Hiking" description="Exploring nature trails and enjoying the great outdoors." buttonLabel="Click Me" buttonVariant="tertiary" imgSrc="/hobby3.jpg" imgAlt="Hobby3"/>
        </section>
      </main>
      <Footer />
    </div>
  );
}