import React from 'react';

const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      url: 'https://facebook.com/smaisahmadyanibatang',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/smaisahmadyanibatang',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C8.396 0 7.996.014 6.802.067 5.618.12 4.835.26 4.188.467c-.693.21-1.283.49-1.873.98-.59.49-1.08 1.08-1.49 1.77-.21.59-.35 1.37-.4 2.55-.06 1.2-.07 1.6-.07 4.22s.01 3.02.07 4.22c.05 1.18.19 1.96.4 2.55.41.69 1 1.28 1.49 1.77.59.49 1.18.77 1.87.98.65.21 1.43.35 2.62.4 1.2.06 1.6.07 4.22.07s3.02-.01 4.22-.07c1.18-.05 1.96-.19 2.55-.4.69-.21 1.28-.49 1.77-.98.49-.49 1.08-1.08 1.49-1.77.21-.59.35-1.37.4-2.55.06-1.2.07-1.6.07-4.22s-.01-3.02-.07-4.22c-.05-1.18-.19-1.96-.4-2.55-.41-.69-1-1.28-1.49-1.77-.59-.49-1.18-.77-1.87-.98-.59-.21-1.37-.35-2.55-.4-1.2-.06-1.6-.07-4.22-.07zm0 1.8c3.58 0 4.01.014 5.42.08.98.04 1.51.21 1.86.35.49.19.84.41 1.21.78.37.37.59.72.78 1.21.14.35.31.88.35 1.86.06 1.41.08 1.84.08 5.42s-.02 4.01-.08 5.42c-.04.98-.21 1.51-.35 1.86-.19.49-.41.84-.78 1.21-.37.37-.72.59-1.21.78-.35.14-.88.31-1.86.35-1.41.06-1.84.08-5.42.08s-4.01-.02-5.42-.08c-.98-.04-1.51-.21-1.86-.35-.49-.19-.84-.41-1.21-.78-.37-.37-.59-.72-.78-1.21-.14-.35-.31-.88-.35-1.86-.06-1.41-.08-1.84-.08-5.42s.02-4.01.08-5.42c.04-.98.21-1.51.35-1.86.19-.49.41-.84.78-1.21.37-.37.72-.59 1.21-.78.35-.14.88-.31 1.86-.35 1.41-.06 1.84-.08 5.42-.08zm0 7.08c-3.67 0-6.64 2.97-6.64 6.64s2.97 6.64 6.64 6.64 6.64-2.97 6.64-6.64-2.97-6.64-6.64-6.64zm0 10.91c-2.37 0-4.29-1.92-4.29-4.29s1.92-4.29 4.29-4.29 4.29 1.92 4.29 4.29-1.92 4.29-4.29 4.29zm6.85-10.82c-.86 0-1.56-.7-1.56-1.56s.7-1.56 1.56-1.56 1.56.7 1.56 1.56-.7 1.56-1.56 1.56z"/>
        </svg>
      )
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/smaisahmadyani',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/smaisahmadyanibatang',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    }
  ];

  const quickLinks = [
    { name: 'Beranda', href: '#hero' },
    { name: 'Profil', href: '#about' },
    { name: 'Program', href: '#programs' },
    { name: 'Berita', href: '#news' },
    { name: 'Kontak', href: '#contact' }
  ];

  return (
    <footer className="bg-gray-800 text-white py-12 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* School Info */}
          <div className="md:col-span-2 animate-slide-in-left">
            <h3 className="text-xl font-bold mb-4 animate-fade-in-up stagger-1">SMA Islam Ahmad Yani Batang</h3>
            <p className="text-gray-300 mb-4 animate-fade-in-up stagger-2">
              Mewujudkan generasi islami yang cerdas dan berakhlak mulia melalui pendidikan berkualitas.
            </p>
            <div className="flex space-x-4 animate-fade-in-up stagger-3">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white hover:scale-110 transition-all duration-300 animate-bounce-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-slide-in-right">
            <h4 className="text-lg font-semibold mb-4 animate-fade-in-up stagger-1">Tautan Cepat</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={link.name} className="animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-slide-in-right stagger-1">
            <h4 className="text-lg font-semibold mb-4 animate-fade-in-up stagger-1">Kontak</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center gap-2 animate-fade-in-up stagger-2 hover-lift transition-all duration-300">
                <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                </svg>
                <span>JL. Kyai Surgi, Batang</span>
              </div>
              <div className="flex items-center gap-2 animate-fade-in-up stagger-3 hover-lift transition-all duration-300">
                <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                </svg>
                <span>ahmadyanismaislam@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center animate-fade-in-up stagger-4">
          <p className="text-gray-300">
            &copy; {new Date().getFullYear()} SMA Islam Ahmad Yani Batang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
