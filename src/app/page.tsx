import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    <h1 className="text-5xl font-bold text-green-700 text-center mb-10">
      Escape Into Nature
    </h1>
    <p className="text-lg text-gray-700 text-center mb-16">
      Discover breathtaking landscapes and peaceful retreats across the globe.
    </p>

    <div className="grid md:grid-cols-2 gap-10">
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <Image src="/mountains.jpg" alt="Mountains" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Majestic Mountains</h2>
        <p className="text-gray-600">
          Explore trails, peaks, and the serenity of high landscapes.
        </p>
      </div>
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <Image src="/beach.jpg" alt="Beach" width={500} height={300} className="rounded-lg mx-auto" />
        <h2 className="mt-4 text-xl font-semibold">Tropical Beaches</h2>
        <p className="text-gray-600">
          Relax with the soothing sound of waves and golden sunsets.
        </p>
      </div>
    </div>
  </main>
);

export default Home;
