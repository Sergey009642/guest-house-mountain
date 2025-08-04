"use client";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Nestled in the heart of nature, our guest house opened its doors in 2018 with a simple mission: 
                  to provide travelers with a peaceful retreat that feels like home.
                </p>
                
                <p>
                  Founded by the Johnson family, who fell in love with this breathtaking location during their 
                  own travels, we've carefully restored this historic property while preserving its original charm 
                  and character.
                </p>
                
                <p>
                  Every room has been thoughtfully designed to offer modern comfort while maintaining the rustic 
                  beauty that makes our guest house truly special. We take pride in creating memorable experiences 
                  for our guests, from the stunning views to the warm, personal service.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">500+</div>
                  <div className="text-gray-600">Happy Guests</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">6</div>
                  <div className="text-gray-600">Years of Service</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1029604/pexels-photo-1029604.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Guest house exterior"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"></div>
              </div>
              
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">★</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">4.9/5</div>
                    <div className="text-sm text-gray-600">Guest Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}