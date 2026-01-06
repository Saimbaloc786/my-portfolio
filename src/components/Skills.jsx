import React, { useState, useEffect } from 'react'
import { Monitor, Server, Wrench, Zap } from 'lucide-react'

const Skills = () => {
  const [animatedSkills, setAnimatedSkills] = useState({})

  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Monitor className="w-8 h-8" />,
      skills: [
        { name: 'HTML', level: 90, color: 'neon-cyan' },
        { name: 'CSS', level: 85, color: 'neon-pink' },
        { name: 'Bootstrap', level: 80, color: 'neon-green' },
        { name: 'JavaScript', level: 75, color: 'neon-yellow' }
      ],
      borderColor: 'border-neon-cyan/50',
      glowColor: 'shadow-neon-cyan'
    },
    {
      title: 'Backend',
      icon: <Server className="w-8 h-8" />,
      skills: [
        { name: 'PHP', level: 90, color: 'neon-pink' },
        { name: 'Laravel', level: 95, color: 'neon-cyan' }
      ],
      borderColor: 'border-neon-pink/50',
      glowColor: 'shadow-neon-pink'
    },
    {
      title: 'Tools',
      icon: <Wrench className="w-8 h-8" />,
      skills: [
        { name: 'VS Code', level: 90, color: 'neon-green' },
        { name: 'Sublime Text', level: 80, color: 'neon-yellow' },
        { name: 'XAMPP', level: 85, color: 'neon-cyan' },
        { name: 'Laragon', level: 85, color: 'neon-pink' }
      ],
      borderColor: 'border-neon-green/50',
      glowColor: 'shadow-neon-glow'
    }
  ]

  useEffect(() => {
    const timer = setTimeout(() => {
      const newAnimatedSkills = {}
      skillCategories.forEach((category, categoryIndex) => {
        category.skills.forEach((skill, skillIndex) => {
          const key = `${categoryIndex}-${skillIndex}`
          setTimeout(() => {
            setAnimatedSkills(prev => ({
              ...prev,
              [key]: skill.level
            }))
          }, (categoryIndex * 500) + (skillIndex * 200))
        })
      })
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="skills" className="py-20 bg-cyber-darker relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-neon-cyan/20 via-transparent to-neon-pink/20"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-4">
            <Zap className="w-8 h-8 text-neon-pink mr-3 animate-pulse" />
            <h2 className="text-3xl lg:text-5xl font-cyber font-bold text-white">
              Skills.<span className="text-neon-pink neon-text">Matrix</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            <span className="text-neon-cyan">&gt; </span>
            A comprehensive overview of my <span className="text-neon-green">technical expertise</span> and 
            <span className="text-neon-yellow"> proficiency levels</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex} 
              className={`bg-cyber-dark/50 rounded-xl border ${category.borderColor} card-hover backdrop-blur-sm p-8 group`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-cyber-darker rounded-full border border-neon-cyan/30 mb-4 group-hover:animate-pulse">
                  <div className="text-neon-cyan">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-cyber font-bold text-white group-hover:text-neon-cyan transition-colors duration-300">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => {
                  const key = `${categoryIndex}-${skillIndex}`
                  const animatedLevel = animatedSkills[key] || 0
                  
                  return (
                    <div key={skillIndex} className="group/skill">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-gray-300 font-body font-medium group-hover/skill:text-white transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className={`text-${skill.color} text-sm font-cyber font-bold`}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-cyber-darker rounded-full h-3 border border-gray-700/50">
                          <div
                            className={`h-3 rounded-full bg-gradient-to-r from-${skill.color} to-${skill.color}/70 transition-all duration-1000 ease-out relative overflow-hidden`}
                            style={{ width: `${animatedLevel}%` }}
                          >
                            {/* Animated shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                          </div>
                        </div>
                        
                        {/* Glowing dot at the end */}
                        <div 
                          className={`absolute top-1/2 transform -translate-y-1/2 w-2 h-2 bg-${skill.color} rounded-full animate-pulse`}
                          style={{ left: `${animatedLevel}%`, marginLeft: '-4px' }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-8 bg-cyber-dark/50 border border-neon-cyan/30 rounded-xl px-8 py-6 backdrop-blur-sm">
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-cyan mb-1 group-hover:animate-pulse">4+</div>
              <div className="text-gray-400 text-sm font-body">Years.Experience</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-neon-pink to-transparent"></div>
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-pink mb-1 group-hover:animate-pulse">10+</div>
              <div className="text-gray-400 text-sm font-body">Projects.Completed</div>
            </div>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-neon-green to-transparent"></div>
            <div className="text-center group">
              <div className="text-3xl font-cyber font-bold text-neon-green mb-1 group-hover:animate-pulse">100%</div>
              <div className="text-gray-400 text-sm font-body">Client.Satisfaction</div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-2 h-2 bg-neon-cyan rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-neon-pink rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-3 h-3 bg-neon-green rounded-full animate-bounce"></div>
      </div>
    </section>
  )
}

export default Skills