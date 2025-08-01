import React, { useState, useEffect } from 'react';
import { Church, Clock, MapPin, Users } from 'lucide-react';

const Spinner = () => (
  <div className="flex items-center justify-center h-screen bg-gray-100">
    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-brand-blue"></div>
  </div>
);

const LandingPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Simulate loading for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="bg-gray-50 text-gray-800 font-sans">
      {/* Hero Section */}
      <header 
        className="relative bg-cover bg-center h-[60vh] text-white flex items-center justify-center"
        style={{ backgroundImage: "url('https://storage.googleapis.com/hostinger-horizons-assets-prod/19b5f498-e815-4b6a-b9fa-8c54618bf6c7/4c6b43e652a558580e8187f41e1e1e7a.jpg')" }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative text-center z-10 animate-fadeInUp">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight" style={{ fontFamily: '"Georgia", "Times New Roman", serif' }}>
            Welcome to Our Church
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
            A place of faith, hope, and community. Join us to celebrate and worship.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-screen-xl mx-auto">
          {/* About Us Section */}
          <section className="mb-20 text-center animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <Church className="h-16 w-16 mx-auto mb-4 text-brand-blue" />
            <h2 className="text-4xl font-bold text-brand-blue-dark mb-4">About Our Community</h2>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed">
              We are a vibrant and welcoming community dedicated to spreading love and faith. Our church is more than just a building; it's a family where everyone is valued and supported. We believe in creating a space where people can connect with God and with one another.
            </p>
          </section>

          {/* Service Times Section */}
          <section className="mb-20 bg-white p-12 rounded-xl shadow-lg animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-brand-blue-dark mb-6">Service Times</h2>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <Clock className="h-8 w-8 mr-4 text-brand-gold" />
                    <div>
                      <h3 className="text-2xl font-semibold">Sunday Worship</h3>
                      <p className="text-gray-600">10:00 AM - 11:30 AM</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-8 w-8 mr-4 text-brand-gold" />
                    <div>
                      <h3 className="text-2xl font-semibold">Bible Study</h3>
                      <p className="text-gray-600">Wednesday, 7:00 PM - 8:30 PM</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 md:mt-0">
                 <img 
                  src="https://storage.googleapis.com/hostinger-horizons-assets-prod/19b5f498-e815-4b6a-b9fa-8c54618bf6c7/555a7d32593358917a3e01860915345c.jpg" 
                  alt="Church Service"
                  className="rounded-lg shadow-md w-full h-auto object-cover"
                />
              </div>
            </div>
          </section>

          {/* Join Us Section */}
          <section className="text-center bg-brand-blue text-white p-12 rounded-xl shadow-lg animate-fadeIn" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-4xl font-bold mb-4">Come and Join Us!</h2>
            <p className="max-w-3xl mx-auto text-lg mb-8">
              We would love for you to be a part of our family. Visit us this weekend and experience the warmth and joy of our community.
            </p>
            <div className="flex items-center justify-center">
              <MapPin className="h-8 w-8 mr-4" />
              <div>
                <h3 className="text-2xl font-semibold">Our Location</h3>
                <p className="text-brand-gold-light">123 Faith Avenue, Community City, 12345</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
