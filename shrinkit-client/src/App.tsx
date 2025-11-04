import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ShrinkitForm from './components/ShrinkitForm';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import CompressIcon from '@mui/icons-material/Compress';
import LockIcon from '@mui/icons-material/Lock';
import BarChartIcon from '@mui/icons-material/BarChart';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import DevicesIcon from '@mui/icons-material/Devices';
import { Fade } from '@mui/material';
import ShrinkitHistory from './components/ShrinkitHistory';

const App: React.FC = () =>{ 
  
  const [isShrinked, setIsShrinked] = useState(false);

  return (

    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-cyan-100 via-teal-50 to-orange-100">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-gradient-to-br from-cyan-300/30 to-teal-300/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-orange-300/30 to-coral-300/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-teal-100/20 to-cyan-100/20 rounded-full blur-3xl"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Container maxWidth="md" sx={{ pt: 8, pb: 4, flexGrow: 1 }}>
          <Fade in timeout={800}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              {/* Logo/Icon */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-orange-400 rounded-2xl blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative bg-white/90 p-2 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300 border-2 border-teal-200">
                    <img 
                      src="/logo.png" 
                      alt="Shrinkit Logo" 
                      className="w-32 h-28 rounded-xl" 
                    />
                  </div>
                </div>
              </Box>

              {/* Title */}
              <Typography 
                variant="h2" 
                sx={{
                  fontWeight: 700,
                  background: 'linear-gradient(to right, #0891b2, #14b8a6, #f97316)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  mb: 1.5,
                  letterSpacing: '-0.025em',
                  fontSize: { xs: '2.5rem', md: '3.5rem' }
                }}
              >
                Shrinkit
              </Typography>

              {/* Subtitle */}
              <Typography 
                variant="h6" 
                sx={{
                  color: '#134e4a',
                  fontWeight: 400,
                  maxWidth: '42rem',
                  mx: 'auto',
                  lineHeight: 1.6,
                  fontSize: { xs: '1rem', md: '1.25rem' },
                  mb: 1
                }}
              >
                Transform long URLs into powerful short links.
              </Typography>
              
              <Typography 
                sx={{
                  color: '#0f766e',
                  fontSize: '0.875rem',
                  mt: 0.5
                }}
              >
                Simple • Secure • Shareable
              </Typography>

              {/* Feature badges */}
              <Box sx={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'center', 
                gap: 1.5, 
                mt: 3 
              }}>
                <span className="px-4 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-cyan-700 shadow-sm border border-cyan-200">
                  ⚡ Instant Shortening
                </span>
                <span className="px-4 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-teal-700 shadow-sm border border-teal-200">
                  🔒 Enterprise Security
                </span>
                <span className="px-4 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-xs font-medium text-orange-700 shadow-sm border border-orange-200">
                  📊 Analytics Ready
                </span>
              </Box>
            </Box>
          </Fade>

          <Fade in timeout={1000}>
            <div>
              <ShrinkitForm setIsShrinked={setIsShrinked}/>
            </div>
          </Fade>

          <ShrinkitHistory isShrinked={isShrinked} />
        </Container>

        <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 700, 
              textAlign: 'center', 
              mb: 8,
              background: 'linear-gradient(to right, #0891b2, #14b8a6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Why Choose Shrinkit?
          </Typography>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-cyan-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <FlashOnIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Easy</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>ShortURL is easy and fast, enter the long link to get your shortened link</Typography>
            </div>

            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <CompressIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Shortened</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>Use any link, no matter what size, ShortURL always shortens</Typography>
            </div>

            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <LockIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Secure</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>It is fast and secure, our service has HTTPS protocol and data encryption</Typography>
            </div>

            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <BarChartIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Statistics</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>Check the number of clicks that your shortened URL received</Typography>
            </div>

            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <VerifiedUserIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Reliable</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>All links that try to disseminate spam, viruses and malware are deleted</Typography>
            </div>

            <div className="group relative bg-white/70 backdrop-blur-sm rounded-xl p-6 border border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-200/50">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <DevicesIcon sx={{ color: 'white' }} />
              </div>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5, color: '#134e4a' }}>Devices</Typography>
              <Typography variant="body2" sx={{ color: '#0f766e', lineHeight: 1.6 }}>Compatible with smartphones, tablets, and desktop devices</Typography>
            </div>
          </div>
        </Container>

        {/* Footer */}
        <footer className="relative z-10 mt-auto py-8 border-t border-teal-200/50 backdrop-blur-sm bg-white/40">
          <Container maxWidth="md">
            <Box sx={{ 
              display: 'flex', 
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              textAlign: { xs: 'center', md: 'left' }
            }}>
              <Typography sx={{ color: '#0f766e', fontSize: '0.875rem' }}>
                © {new Date().getFullYear()} Shrinkit. Built for the modern web.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3, fontSize: '0.875rem' }}>
                <a href="/" className="text-teal-600 hover:text-orange-600 transition-colors">Privacy</a>
                <a href="/" className="text-teal-600 hover:text-orange-600 transition-colors">Terms</a>
                <a href="/" className="text-teal-600 hover:text-orange-600 transition-colors">API</a>
                <a href="/" className="text-teal-600 hover:text-orange-600 transition-colors">Support</a>
              </Box>
            </Box>
          </Container>
        </footer>
      </div>
    </div>
  );

}

export default App;