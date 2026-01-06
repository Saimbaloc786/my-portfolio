import React from 'react'
import { Code, Database, Globe, Users, Cpu, Shield, Zap, Terminal } from 'lucide-react'

const About = () => {
  const languages = [
    { name: 'English', level: 'Fluent', color: 'neon-cyan' },
    { name: 'Urdu', level: 'Fluent', color: 'neon-pink' },
    { name: 'Arabic', level: 'Intermediate', color: 'neon-green' },
    { name: 'Hindi', level: 'Basics', color: 'neon-yellow' }
  ]

  const highlights = [
    {
      icon: <Code className="w-8 h-8 text-neon-cyan" />,
      title: 'Full-Stack Development',
      description: 'Expertise in both frontend and backend technologies',
      color: 'neon-cyan'
    },
    {
      icon: <Database className="w-8 h-8 text-neon-pink" />,
      title: 'Database Management',
      description: 'Skilled in MySQL and database optimization',
      color: 'neon-pink'
    },
    {
      icon: <Globe className="w-8 h-8 text-neon-green" />,
      title: 'API Integration',
      description: 'Experience with RESTful APIs and third-party services',
      color: 'neon-green'
    },
    {
      icon: <Users className="w-8 h-8 text-neon-yellow" />,
      title: 'Team Collaboration',
      description: 'Strong communication and version control skills',
      color: 'neon-yellow'
    }
  ]

  return (
    <section id="about" className="py-20 bg-cyber-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-neon-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-neon-pink rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-4">
            <Terminal className="w-8 h-8 text-neon-cyan mr-3 animate-pulse" />
            <h2 className="text-3xl lg:text-5xl font-cyber font-bold text-white">
              About.<span className="text-neon-cyan neon-text">exe</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            <span className="text-neon-pink">&gt; </span>
            Passionate about creating <span className="text-neon-cyan">efficient</span>, 
            <span className="text-neon-green"> scalable</span> web solutions with 
            <span className="text-neon-yellow"> modern technologies</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="mb-8 p-6 bg-cyber-dark/50 border border-neon-cyan/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center mb-4">
                <Cpu className="w-6 h-6 text-neon-green mr-3 animate-spin-slow" />
                <h3 className="text-2xl font-cyber font-bold text-white">Professional.Profile</h3>
              </div>
              <div className="space-y-4 font-body">
                <p className="text-gray-300 leading-relaxed">
                  <span className="text-neon-cyan">Enthusiastic</span> and <span className="text-neon-pink">detail-oriented</span> Laravel developer 
                  with a Bachelor of Science in Information Technology. I have proven experience in developing 
                  <span className="text-neon-green"> robust web applications</span> using the Laravel framework.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Skilled in <span className="text-neon-yellow">PHP</span>, <span className="text-neon-cyan">MySQL</span>, and 
                  <span className="text-neon-pink"> JavaScript</span>, with hands-on experience in version control and API integration. 
                  I'm passionate about writing <span className="text-neon-green">clean, maintainable code</span> and staying up-to-date 
                  with the latest web development trends.
                </p>
              </div>
            </div>

            <div className="p-6 bg-cyber-dark/50 border border-neon-pink/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-neon-pink mr-3 animate-pulse" />
                <h4 className="text-lg font-cyber font-semibold text-white">Language.Protocols</h4>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {languages.map((lang, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center p-3 bg-cyber-darker/50 rounded-lg border border-gray-700/50 hover:border-neon-cyan/50 transition-all duration-300 card-hover"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="font-medium text-white font-body">{lang.name}</span>
                    <span className={`text-sm text-${lang.color} font-cyber font-bold`}>{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div 
                key={index} 
                className="p-6 bg-cyber-dark/50 border border-gray-700/50 rounded-xl card-hover backdrop-blur-sm group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-lg font-cyber font-semibold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="text-gray-400 text-sm font-body group-hover:text-gray-300 transition-colors duration-300">
                  {item.description}
                </p>
                
                {/* Animated Border */}
                <div className="mt-4 h-1 bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-cyber-dark/50 border border-neon-cyan/30 rounded-xl shadow-neon-glow px-8 py-6 backdrop-blur-sm">
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-cyan group-hover:animate-pulse">4+</div>
              <div className="text-gray-400 text-sm font-body">Years.Experience</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-neon-pink to-transparent"></div>
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-pink group-hover:animate-pulse">10+</div>
              <div className="text-gray-400 text-sm font-body">Projects.Completed</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-neon-green to-transparent"></div>
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-green group-hover:animate-pulse">100%</div>
              <div className="text-gray-400 text-sm font-body">Client.Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About