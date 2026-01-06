import React from 'react'
import { Heart, Github, Linkedin, Mail, Phone, Terminal, Code, Zap } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      href: '#',
      label: 'GitHub',
      color: 'hover:bg-neon-cyan hover:text-cyber-dark'
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: '#',
      label: 'LinkedIn',
      color: 'hover:bg-neon-pink hover:text-cyber-dark'
    },
    {
      icon: <Mail className="w-5 h-5" />,
      href: 'mailto:saimbaloch510@gmail.com',
      label: 'Email',
      color: 'hover:bg-neon-green hover:text-cyber-dark'
    },
    {
      icon: <Phone className="w-5 h-5" />,
      href: 'tel:03299101249',
      label: 'Phone',
      color: 'hover:bg-neon-yellow hover:text-cyber-dark'
    }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <footer className="bg-cyber-darker border-t border-neon-cyan/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-64 h-64 bg-neon-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-pink rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-4">
              <Terminal className="w-8 h-8 text-neon-cyan mr-3 animate-pulse" />
              <h3 className="text-2xl font-cyber font-bold">
                <span className="text-white">Muhammad</span>
                <span className="text-neon-cyan neon-text ml-2">Saim</span>
              </h3>
            </div>
            <div className="mb-6 p-4 bg-cyber-dark/50 border border-neon-cyan/30 rounded-lg backdrop-blur-sm">
              <p className="text-gray-300 font-body leading-relaxed">
                <span className="text-neon-pink">Laravel Developer</span> passionate about creating 
                <span className="text-neon-cyan"> efficient</span>, <span className="text-neon-green">scalable</span> web solutions. 
                Always ready to take on new <span className="text-neon-yellow">challenges</span> and deliver exceptional results.
              </p>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  aria-label={link.label}
                  className={`w-10 h-10 bg-cyber-dark border border-gray-700 rounded-full flex items-center justify-center ${link.color} transition-all duration-300 transform hover:scale-110`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="flex items-center mb-4">
              <Code className="w-6 h-6 text-neon-pink mr-3 animate-pulse" />
              <h4 className="text-lg font-cyber font-semibold text-white">Quick.Links</h4>
            </div>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-neon-cyan transition-colors duration-300 font-body flex items-center group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="w-2 h-2 bg-neon-cyan rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="flex items-center mb-4">
              <Zap className="w-6 h-6 text-neon-green mr-3 animate-pulse" />
              <h4 className="text-lg font-cyber font-semibold text-white">Get.In.Touch</h4>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300 p-3 bg-cyber-dark/30 rounded-lg border border-gray-700/50 hover:border-neon-cyan/50 transition-all duration-300">
                <Mail className="w-4 h-4 mr-3 text-neon-cyan" />
                <span className="font-body text-sm">saimbaloch510@gmail.com</span>
              </div>
              <div className="flex items-center text-gray-300 p-3 bg-cyber-dark/30 rounded-lg border border-gray-700/50 hover:border-neon-pink/50 transition-all duration-300">
                <Phone className="w-4 h-4 mr-3 text-neon-pink" />
                <span className="font-body text-sm">03299101249</span>
              </div>
              <div className="flex items-start text-gray-300 p-3 bg-cyber-dark/30 rounded-lg border border-gray-700/50 hover:border-neon-green/50 transition-all duration-300">
                <svg className="w-4 h-4 mr-3 mt-1 text-neon-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="font-body text-sm">Model Town, Lahore<br />Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neon-cyan/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm font-body">
              <span className="text-neon-cyan">&copy; {currentYear}</span> Muhammad Saim. 
              <span className="text-neon-pink"> All rights reserved</span>.
            </p>
            <p className="text-gray-400 text-sm flex items-center mt-4 md:mt-0 font-body">
              Made with <Heart className="w-4 h-4 mx-1 text-neon-pink animate-pulse" /> using 
              <span className="text-neon-cyan ml-1">React</span> & 
              <span className="text-neon-green ml-1">Tailwind CSS</span>
            </p>
          </div>
        </div>

        {/* Animated Border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-green animate-pulse"></div>
      </div>
    </footer>
  )
}

export default Footer