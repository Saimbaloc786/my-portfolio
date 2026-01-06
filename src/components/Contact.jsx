import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageSquare, Terminal, Zap, Shield } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone.Line',
      value: '03299101249',
      link: 'tel:03299101249',
      color: 'neon-cyan'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email.Protocol',
      value: 'saimbaloch510@gmail.com',
      link: 'mailto:saimbaloch510@gmail.com',
      color: 'neon-pink'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location.Data',
      value: 'Model Town, Lahore',
      link: '#',
      color: 'neon-green'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-cyber-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-neon-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-pink rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-4">
            <Terminal className="w-8 h-8 text-neon-cyan mr-3 animate-pulse" />
            <h2 className="text-3xl lg:text-5xl font-cyber font-bold text-white">
              Get.In.<span className="text-neon-cyan neon-text">Touch</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            <span className="text-neon-pink">&gt; </span>
            Ready to start your next <span className="text-neon-cyan">project</span>? 
            Let's discuss how I can help bring your <span className="text-neon-green">ideas</span> to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="mb-8 p-6 bg-cyber-dark/50 border border-neon-cyan/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-neon-green mr-3 animate-pulse" />
                <h3 className="text-2xl font-cyber font-bold text-white">Let's.Connect</h3>
              </div>
              <p className="text-gray-300 font-body leading-relaxed">
                <span className="text-neon-cyan">I'm always interested</span> in new opportunities and exciting projects. 
                Whether you have a question about my work, want to discuss a potential collaboration, 
                or just want to say hello, <span className="text-neon-pink">I'd love to hear from you</span>.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  className="flex items-center p-4 bg-cyber-dark/50 border border-gray-700/50 rounded-lg hover:border-neon-cyan/50 transition-all duration-300 group backdrop-blur-sm"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`text-${item.color} mr-4 group-hover:animate-pulse transition-transform duration-200`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-cyber font-semibold text-white group-hover:text-neon-cyan transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 font-body group-hover:text-gray-300 transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="p-6 bg-cyber-dark/50 border border-neon-pink/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center mb-3">
                <Shield className="w-5 h-5 text-neon-pink mr-3 animate-pulse" />
                <h4 className="font-cyber font-semibold text-white">References.Available</h4>
              </div>
              <p className="text-gray-400 text-sm font-body">
                <span className="text-neon-green">Professional references</span> will be provided upon request 
                during the <span className="text-neon-cyan">interview process</span>.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-cyber-dark/50 border border-neon-cyan/50 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center mb-6">
                <MessageSquare className="w-6 h-6 text-neon-pink mr-3 animate-pulse" />
                <h3 className="text-2xl font-cyber font-bold text-white">Send.Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-cyber font-medium text-neon-cyan mb-2">
                    Full.Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cyber-darker border border-gray-700 rounded-lg focus:ring-2 focus:ring-neon-cyan focus:border-neon-cyan transition-all duration-300 text-white font-body placeholder-gray-500"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-cyber font-medium text-neon-pink mb-2">
                    Email.Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cyber-darker border border-gray-700 rounded-lg focus:ring-2 focus:ring-neon-pink focus:border-neon-pink transition-all duration-300 text-white font-body placeholder-gray-500"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-cyber font-medium text-neon-green mb-2">
                    Subject.Line
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-cyber-darker border border-gray-700 rounded-lg focus:ring-2 focus:ring-neon-green focus:border-neon-green transition-all duration-300 text-white font-body placeholder-gray-500"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-cyber font-medium text-neon-yellow mb-2">
                    Message.Body
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-cyber-darker border border-gray-700 rounded-lg focus:ring-2 focus:ring-neon-yellow focus:border-neon-yellow transition-all duration-300 text-white font-body placeholder-gray-500 resize-none"
                    placeholder="Tell me about your project or inquiry..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center px-6 py-4 bg-gradient-to-r from-neon-cyan to-neon-pink text-cyber-dark rounded-lg hover:shadow-neon-glow transition-all duration-300 font-cyber font-bold transform hover:scale-105"
                >
                  <Send className="mr-3 group-hover:animate-bounce" size={18} />
                  TRANSMIT.MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-40 left-10 w-2 h-2 bg-neon-cyan rounded-full animate-ping"></div>
        <div className="absolute top-60 right-20 w-1 h-1 bg-neon-pink rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-neon-green rounded-full animate-bounce"></div>
      </div>
    </section>
  )
}

export default Contact