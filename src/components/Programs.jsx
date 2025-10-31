import React, { useState } from 'react';

const Programs = () => {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  const programs = [
    {
      title: 'Ekstrakurikuler',
      icon: (
        <svg className="w-8 h-8 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"/>
        </svg>
      ),
      items: ['Pramuka', 'Paskibra', 'Tahfidz', 'Karya Ilmiah Remaja'],
      description: 'Berbagai kegiatan ekstrakurikuler untuk mengembangkan bakat dan minat siswa.'
    },
    {
      title: 'Prestasi',
      icon: (
        <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
        </svg>
      ),
      items: ['Juara lomba MTQ', 'Olimpiade Sains', 'Lomba debat'],
      description: 'Pencapaian siswa dalam berbagai kompetisi dan perlombaan.'
    },
    {
      title: 'Kurikulum',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      items: [],
      description: 'Kurikulum Nasional berbasis nilai-nilai Islam yang mengedepankan pengembangan karakter dan akademik.'
    }
  ];

  return (
    <section id="programs" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Program Unggulan SMA Islam Ahmad Yani Batang
          </h2>
          <p className="text-lg text-gray-600 animate-slide-in-left stagger-1">
            Menyediakan berbagai program untuk mengembangkan potensi siswa secara maksimal
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`bg-gray-50 p-6 rounded-lg shadow-lg hover-lift transition-all duration-700 ease-in-out cursor-pointer animate-scale-in stagger-${index + 1} hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50 ${expandedCard === index ? 'bg-blue-50 border-2 border-blue-200 shadow-2xl scale-105' : ''}`}
              onClick={() => toggleCard(index)}
            >
              <div className="flex items-center mb-4">
                <div className="animate-bounce-in stagger-1">
                  {program.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 ml-3 animate-fade-in-up stagger-2">{program.title}</h3>
              </div>
              <p className="text-gray-700 mb-4 animate-fade-in-up stagger-3">{program.description}</p>
              {program.items.length > 0 && (
                <ul className={`list-disc list-inside text-gray-700 transition-all duration-500 ${expandedCard === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                  {program.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="animate-fade-in-up" style={{ animationDelay: `${itemIndex * 0.1}s` }}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 text-blue-600 font-semibold animate-pulse hover:text-blue-800 transition-colors duration-700 ease-in-out">
                {expandedCard === index ? 'Klik untuk tutup' : 'Klik untuk detail'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
