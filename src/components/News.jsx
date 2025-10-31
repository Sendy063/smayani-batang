import React, { useState } from 'react';

const News = () => {
  const [expandedNews, setExpandedNews] = useState(null);

  const toggleNews = (id) => {
    setExpandedNews(expandedNews === id ? null : id);
  };

  const newsItems = [
    {
      id: 1,
      title: 'Peringatan Hari Santri Nasional di SMA Islam Ahmad Yani Batang',
      date: '10 Oktober 2023',
      summary: 'SMA Islam Ahmad Yani Batang mengadakan peringatan Hari Santri Nasional dengan berbagai kegiatan keagamaan dan kebudayaan.',
      fullContent: 'SMA Islam Ahmad Yani Batang mengadakan peringatan Hari Santri Nasional dengan berbagai kegiatan keagamaan dan kebudayaan. Acara ini dihadiri oleh seluruh siswa, guru, dan staf sekolah. Kegiatan dimulai dengan upacara bendera, dilanjutkan dengan tausiyah dari ustadz tamu, dan diakhiri dengan berbagai lomba seperti MTQ dan kegiatan olahraga.',
      icon: (
        <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Siswa SMA Islam Ahmad Yani Batang Raih Juara Olimpiade Sains',
      date: '5 September 2023',
      summary: 'Siswa berprestasi dari SMA Islam Ahmad Yani Batang berhasil meraih juara dalam Olimpiade Sains tingkat provinsi.',
      fullContent: 'Siswa berprestasi dari SMA Islam Ahmad Yani Batang berhasil meraih juara dalam Olimpiade Sains tingkat provinsi. Prestasi ini diraih oleh tim siswa yang terdiri dari 3 orang siswa kelas XI. Mereka berhasil mengalahkan ratusan peserta dari sekolah-sekolah lain di Jawa Tengah.',
      icon: (
        <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Workshop Karya Ilmiah Remaja untuk Siswa',
      date: '20 Agustus 2023',
      summary: 'Workshop ini bertujuan meningkatkan kemampuan riset dan penulisan karya ilmiah bagi siswa SMA Islam Ahmad Yani Batang.',
      fullContent: 'Workshop ini bertujuan meningkatkan kemampuan riset dan penulisan karya ilmiah bagi siswa SMA Islam Ahmad Yani Batang. Workshop diadakan selama 2 hari dengan menghadirkan narasumber dari universitas ternama. Siswa belajar tentang metodologi penelitian, teknik penulisan, dan presentasi karya ilmiah.',
      icon: (
        <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      )
    },
  ];

  return (
    <section id="news" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Berita Terbaru
          </h2>
          <p className="text-lg text-gray-600 animate-slide-in-left stagger-1">
            Informasi terbaru dan kegiatan di SMA Islam Ahmad Yani Batang
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-lg shadow-lg hover-lift transition-all duration-500 animate-scale-in hover:shadow-2xl hover:scale-105">
              <div className="flex items-center mb-4">
                <div className="animate-bounce-in stagger-1">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-emerald-700 ml-3 animate-fade-in-up stagger-2">{item.title}</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4 animate-fade-in-up stagger-3">{item.date}</p>
              <p className="text-gray-700 mb-4 animate-fade-in-up stagger-4">{item.summary}</p>
              <button
                onClick={() => toggleNews(item.id)}
                className="text-emerald-600 hover:text-emerald-800 font-semibold transition-colors animate-pulse focus-ring"
              >
                {expandedNews === item.id ? 'Tutup' : 'Baca Selengkapnya'}
              </button>
              {expandedNews === item.id && (
                <div className="mt-4 p-4 bg-emerald-50 rounded-lg animate-fade-in-up">
                  <p className="text-gray-700">{item.fullContent}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
