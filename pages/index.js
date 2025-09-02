import Head from "next/head";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";

export default function Home() {
  return (
    <>
      <Head>
        <title>Tallento.ai — Where AI Meets Ambition</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Find your dream job now with Tallento.ai" />
      </Head>
      <main className="min-h-screen pb-12">
        <div className="pt-6">
          <Header />
          <HeroBanner />
        </div>
      </main>
    </>
  );
}
