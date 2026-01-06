import React, { useState, useEffect } from 'react'
import { Download, Mail, Phone, MapPin, Terminal, Code, Zap } from 'lucide-react'

const Hero = () => {
  const [text, setText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const fullText = 'Laravel Developer'

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)

    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)

    return () => {
      clearInterval(timer)
      clearInterval(cursorTimer)
    }
  }, [])

  return (
    <section id="home" className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Matrix Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="matrix-bg"></div>
      </div>
      
      {/* Scan Lines */}
      <div className="absolute inset-0 scan-lines"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-20 w-1 h-1 bg-neon-pink rounded-full animate-ping"></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-neon-green rounded-full animate-bounce"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 text-center lg:text-left">
            {/* Glitch Name Effect */}
            <h1 className="text-4xl lg:text-7xl font-cyber font-bold mb-4 glitch" data-text="Muhammad Saim">
              <span className="text-white">Muhammad</span>
              <span className="text-neon-cyan neon-text ml-4">Saim</span>
            </h1>
            
            {/* Typing Animation */}
            <div className="text-xl lg:text-3xl mb-8 font-body font-medium">
              <span className="text-neon-pink">&gt; </span>
              <span className="text-gray-300">{text}</span>
              <span className={`text-neon-cyan ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity`}>|</span>
            </div>
            
            <div className="mb-8 p-6 bg-cyber-dark/50 border border-neon-cyan/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center mb-3">
                <Terminal className="w-5 h-5 text-neon-green mr-2" />
                <span className="text-neon-green font-cyber text-sm">system.profile.load()</span>
              </div>
              <p className="text-gray-300 font-body leading-relaxed">
                <span className="text-neon-cyan">Enthusiastic</span> and <span className="text-neon-pink">detail-oriented</span> Laravel developer 
                with expertise in building <span className="text-neon-green">robust web applications</span>. 
                Specialized in full-stack development with <span className="text-neon-yellow">modern technologies</span>.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="#contact"
                className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-neon-cyan to-neon-pink text-cyber-dark rounded-lg hover:shadow-neon-glow transition-all duration-300 font-cyber font-bold transform hover:scale-105"
              >
                <Mail className="mr-3 group-hover:animate-bounce" size={20} />
                INITIALIZE_CONTACT
              </a>
              <button className="group inline-flex items-center px-8 py-4 border-2 border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan hover:text-cyber-dark transition-all duration-300 font-cyber font-bold neon-border">
                <Download className="mr-3 group-hover:animate-bounce" size={20} />
                DOWNLOAD_CV.exe
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm font-body">
              <div className="flex items-center justify-center sm:justify-start p-3 bg-cyber-dark/30 rounded-lg border border-neon-cyan/20 hover:border-neon-cyan/50 transition-all duration-300">
                <Phone className="mr-2 text-neon-green" size={16} />
                <span className="text-gray-300">03299101249</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start p-3 bg-cyber-dark/30 rounded-lg border border-neon-pink/20 hover:border-neon-pink/50 transition-all duration-300">
                <Mail className="mr-2 text-neon-pink" size={16} />
                <span className="text-gray-300">saimbaloch510@gmail.com</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start p-3 bg-cyber-dark/30 rounded-lg border border-neon-yellow/20 hover:border-neon-yellow/50 transition-all duration-300">
                <MapPin className="mr-2 text-neon-yellow" size={16} />
                <span className="text-gray-300">Model Town, Lahore</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
            <div className="relative">
              {/* Outer Ring */}
              <div className="w-96 h-96 border-2 border-neon-cyan/30 rounded-full animate-spin-slow relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-neon-cyan rounded-full animate-pulse"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-neon-pink rounded-full animate-pulse"></div>
                <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-neon-green rounded-full animate-pulse"></div>
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-neon-yellow rounded-full animate-pulse"></div>
              </div>
              
              {/* Middle Ring */}
              <div className="absolute inset-8 border border-neon-pink/50 rounded-full animate-pulse">
                <div className="w-full h-full flex items-center justify-center">
                  {/* Inner Content */}
                  <div className="w-64 h-64 bg-gradient-to-br from-cyber-dark to-cyber-purple rounded-full flex items-center justify-center border border-neon-cyan/50 shadow-neon-glow">
                    <div className="text-center">
                      <Code className="w-16 h-16 text-neon-cyan mx-auto mb-4 animate-float" />
                      <div className="text-4xl font-cyber font-bold text-neon-cyan neon-text">MS</div>
                      <div className="text-sm text-gray-400 font-body mt-2">DEVELOPER.exe</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Code Symbols */}
              <div className="absolute -top-4 -left-4 text-neon-green animate-float">{'<>'}</div>
              <div className="absolute -top-4 -right-4 text-neon-pink animate-float-delay">{'{}'}</div>
              <div className="absolute -bottom-4 -left-4 text-neon-yellow animate-float-delay">{'[]'}</div>
              <div className="absolute -bottom-4 -right-4 text-neon-cyan animate-float">{'/>'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero