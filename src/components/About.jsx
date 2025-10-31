import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Tentang SMA Islam Ahmad Yani Batang
          </h2>
          <p className="text-lg text-gray-600 animate-slide-in-left stagger-1">
            Sekolah unggulan yang berkomitmen mencetak generasi berkualitas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg animate-slide-in-left hover-lift transition-all duration-700 ease-in-out hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-3 animate-fade-in-up stagger-1">
              <svg className="w-6 h-6 text-blue-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.84L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.84l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg> Informasi Sekolah
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="animate-fade-in-up stagger-2 duration-700 ease-in-out"><strong>Berdiri sejak:</strong> 25 September 1985</p>
              <p className="animate-fade-in-up stagger-3 duration-700 ease-in-out"><strong>Akreditasi:</strong> B (SK BAN-SM No. 1347/BAN-SM/SK/2021)</p>
              <p className="animate-fade-in-up stagger-4 duration-700 ease-in-out"><strong>Jumlah Siswa:</strong> 173 (81 putra, 92 putri)</p>
              <p className="animate-fade-in-up stagger-5 duration-700 ease-in-out"><strong>Jumlah Guru:</strong> 23 guru profesional</p>
              <p className="animate-fade-in-up stagger-6 duration-700 ease-in-out"><strong>Kepala Sekolah:</strong> Mohammad Akyas</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg animate-slide-in-right hover-lift transition-all duration-700 ease-in-out hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-br hover:from-white hover:to-blue-50">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center gap-3 animate-fade-in-up stagger-1">
              <svg className="w-6 h-6 text-red-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
              </svg> Alamat
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="animate-fade-in-up stagger-2 duration-700 ease-in-out">JL. Kyai Surgi</p>
              <p className="animate-fade-in-up stagger-3 duration-700 ease-in-out">Proyonanggan Selatan</p>
              <p className="animate-fade-in-up stagger-4 duration-700 ease-in-out">Kec. Batang, Kab. Batang</p>
              <p className="animate-fade-in-up stagger-5 duration-700 ease-in-out">Jawa Tengah, Indonesia</p>
            </div>
            <div className="mt-6 rounded-lg overflow-hidden shadow-lg animate-scale-in stagger-6 duration-700 ease-in-out">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.902!2d109.716!3d-6.902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMDcuMiJTIDEwOcKwNDInNTUuMiJF!5e0!3m2!1sen!2sid!4v1234567890!5m2!1sen!2sid"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Lokasi SMA Islam Ahmad Yani Batang"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
