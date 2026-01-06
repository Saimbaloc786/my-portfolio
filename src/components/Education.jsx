import React from 'react'
import { GraduationCap, Calendar, MapPin, Award, BookOpen, Cpu, Zap } from 'lucide-react'

const Education = () => {
  const studyAreas = [
    'Web Development',
    'Database Management', 
    'Software Engineering',
    'System Analysis',
    'Network Security',
    'Project Management'
  ]

  const achievements = [
    {
      icon: <Award className="w-6 h-6 text-neon-cyan" />,
      title: 'Academic.Excellence',
      description: 'Maintained strong academic performance throughout the program',
      color: 'neon-cyan'
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-neon-pink" />,
      title: 'Practical.Learning',
      description: 'Hands-on experience with real-world projects and case studies',
      color: 'neon-pink'
    },
    {
      icon: <Cpu className="w-6 h-6 text-neon-green" />,
      title: 'Industry.Ready',
      description: 'Curriculum aligned with current industry standards and practices',
      color: 'neon-green'
    }
  ]

  return (
    <section id="education" className="py-20 bg-cyber-darker relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-64 h-64 bg-neon-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-neon-yellow rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-4">
            <BookOpen className="w-8 h-8 text-neon-yellow mr-3 animate-pulse" />
            <h2 className="text-3xl lg:text-5xl font-cyber font-bold text-white">
              Education.<span className="text-neon-yellow neon-text">System</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            <span className="text-neon-green">&gt; </span>
            Academic foundation that supports my <span className="text-neon-cyan">technical expertise</span>
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-cyber-dark/50 rounded-2xl border border-neon-cyan/50 card-hover backdrop-blur-sm overflow-hidden group">
            <div className="h-2 bg-gradient-to-r from-neon-cyan via-neon-pink to-neon-green"></div>
            
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-cyber-darker border border-neon-cyan/50 rounded-full flex items-center justify-center group-hover:animate-pulse">
                    <GraduationCap className="w-8 h-8 text-neon-cyan" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-2xl font-cyber font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300">
                    Bachelor.of.Science.in.Information.Technology
                  </h3>
                  <h4 className="text-xl text-neon-cyan font-cyber font-semibold mb-4">
                    University.of.Sargodha
                  </h4>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-gray-300 p-3 bg-cyber-darker/50 rounded-lg border border-gray-700/50">
                      <Calendar className="w-5 h-5 mr-3 text-neon-pink" />
                      <span className="font-body">2021 - 2025</span>
                    </div>
                    <div className="flex items-center text-gray-300 p-3 bg-cyber-darker/50 rounded-lg border border-gray-700/50">
                      <MapPin className="w-5 h-5 mr-3 text-neon-green" />
                      <span className="font-body">Sargodha, Pakistan</span>
                    </div>
                  </div>

                  <div className="bg-cyber-darker/50 border border-neon-pink/30 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <Zap className="w-5 h-5 text-neon-pink mr-3 animate-pulse" />
                      <h5 className="text-lg font-cyber font-semibold text-white">
                        Key.Areas.of.Study
                      </h5>
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      {studyAreas.map((area, index) => (
                        <div 
                          key={index}
                          className="flex items-center p-2 hover:bg-cyber-dark/50 rounded transition-all duration-300"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="w-2 h-2 bg-neon-cyan rounded-full mr-3 animate-pulse"></div>
                          <span className="text-gray-300 font-body hover:text-neon-cyan transition-colors duration-300">
                            {area}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-cyber-dark/50 border border-gray-700/50 rounded-xl p-6 text-center card-hover backdrop-blur-sm group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-12 h-12 bg-cyber-darker border border-neon-cyan/30 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse">
                  {achievement.icon}
                </div>
                <h4 className="text-lg font-cyber font-semibold text-white mb-2 group-hover:text-neon-cyan transition-colors duration-300">
                  {achievement.title}
                </h4>
                <p className="text-gray-400 text-sm font-body group-hover:text-gray-300 transition-colors duration-300">
                  {achievement.description}
                </p>
                
                {/* Animated underline */}
                <div className={`mt-4 h-0.5 bg-gradient-to-r from-transparent via-${achievement.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>
            ))}
          </div>

          {/* Timeline Effect */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-4 p-4 bg-cyber-dark/50 border border-neon-green/30 rounded-lg backdrop-blur-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
                <span className="text-neon-green font-cyber font-bold">2021</span>
              </div>
              <div className="w-16 h-0.5 bg-gradient-to-r from-neon-green to-neon-cyan"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse"></div>
                <span className="text-neon-cyan font-cyber font-bold">PRESENT</span>
              </div>
              <div className="w-16 h-0.5 bg-gradient-to-r from-neon-cyan to-neon-pink"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-neon-pink rounded-full animate-pulse"></div>
                <span className="text-neon-pink font-cyber font-bold">2025</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education