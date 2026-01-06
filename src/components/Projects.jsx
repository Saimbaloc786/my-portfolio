import React from 'react'
import { ExternalLink, Github, FileText, ShoppingCart, MessageSquare, Users, Calendar, Tag, Cpu, Database } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'GST.Billing.System',
      description: 'Comprehensive GST billing software using Laravel to streamline invoicing and tax calculation for small businesses.',
      image: '/api/placeholder/400/250',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      features: [
        {
          icon: <FileText className="w-5 h-5" />,
          title: 'Invoice.Generation',
          description: 'Automated GST compliant invoices with dynamic CGST, SGST, and IGST calculation'
        },
        {
          icon: <Users className="w-5 h-5" />,
          title: 'Client.Management',
          description: 'Manage client information with GSTIN validation and storage'
        },
        {
          icon: <ShoppingCart className="w-5 h-5" />,
          title: 'Product.Catalog',
          description: 'Product catalog system for easy selection and inclusion in invoices'
        }
      ],
      color: 'from-neon-cyan to-neon-pink',
      borderColor: 'border-neon-cyan/50'
    },
    {
      title: 'Blog.Platform.Pro',
      description: 'Feature-rich blog platform using Laravel, focusing on usability and scalability with comprehensive content management.',
      image: '/api/placeholder/400/250',
      technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      features: [
        {
          icon: <Users className="w-5 h-5" />,
          title: 'User.Authentication',
          description: 'Secure authentication with role-based access control (admin, editor, user)'
        },
        {
          icon: <Calendar className="w-5 h-5" />,
          title: 'Post.Management',
          description: 'Create, edit, delete posts with tagging, categorizing, and scheduling'
        },
        {
          icon: <MessageSquare className="w-5 h-5" />,
          title: 'Comment.System',
          description: 'Robust commenting system allowing user interaction on posts'
        }
      ],
      color: 'from-neon-pink to-neon-green',
      borderColor: 'border-neon-pink/50'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-cyber-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 left-20 w-96 h-96 bg-neon-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-neon-pink rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center mb-4">
            <Cpu className="w-8 h-8 text-neon-green mr-3 animate-spin-slow" />
            <h2 className="text-3xl lg:text-5xl font-cyber font-bold text-white">
              Featured.<span className="text-neon-green neon-text">Projects</span>
            </h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-body">
            <span className="text-neon-pink">&gt; </span>
            Showcasing my expertise in <span className="text-neon-cyan">Laravel development</span> through 
            <span className="text-neon-yellow"> real-world applications</span>
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`bg-cyber-dark/50 rounded-2xl border ${project.borderColor} card-hover backdrop-blur-sm overflow-hidden group`}
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
              
              <div className="p-8">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <div>
                    <div className="flex items-center mb-4">
                      <Database className="w-6 h-6 text-neon-cyan mr-3 animate-pulse" />
                      <h3 className="text-2xl font-cyber font-bold text-white group-hover:text-neon-cyan transition-colors duration-300">
                        {project.title}
                      </h3>
                    </div>
                    
                    <div className="mb-6 p-4 bg-cyber-darker/50 border border-gray-700/50 rounded-lg">
                      <p className="text-gray-300 font-body leading-relaxed">
                        <span className="text-neon-pink">&gt; </span>
                        {project.description}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-lg font-cyber font-semibold text-white mb-3 flex items-center">
                        <Tag className="w-5 h-5 text-neon-yellow mr-2" />
                        Tech.Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-cyber-darker border border-neon-cyan/30 text-neon-cyan rounded-full text-sm font-cyber font-medium hover:border-neon-cyan hover:shadow-neon-cyan transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button className="group/btn inline-flex items-center px-6 py-3 bg-gradient-to-r from-neon-cyan to-neon-pink text-cyber-dark rounded-lg hover:shadow-neon-glow transition-all duration-300 font-cyber font-bold transform hover:scale-105">
                        <ExternalLink className="mr-2 group-hover/btn:animate-bounce" size={18} />
                        LIVE.DEMO
                      </button>
                      <button className="group/btn inline-flex items-center px-6 py-3 border-2 border-neon-cyan text-neon-cyan rounded-lg hover:bg-neon-cyan hover:text-cyber-dark transition-all duration-300 font-cyber font-bold neon-border">
                        <Github className="mr-2 group-hover/btn:animate-spin" size={18} />
                        SOURCE.CODE
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-cyber font-semibold text-white mb-4 flex items-center">
                      <Cpu className="w-5 h-5 text-neon-green mr-2 animate-pulse" />
                      Key.Features
                    </h4>
                    <div className="space-y-4">
                      {project.features.map((feature, featureIndex) => (
                        <div 
                          key={featureIndex} 
                          className="flex items-start space-x-3 p-4 bg-cyber-darker/50 border border-gray-700/50 rounded-lg hover:border-neon-cyan/50 transition-all duration-300 group/feature"
                          style={{ animationDelay: `${featureIndex * 0.1}s` }}
                        >
                          <div className="text-neon-cyan mt-1 group-hover/feature:animate-pulse">
                            {feature.icon}
                          </div>
                          <div>
                            <h5 className="font-cyber font-semibold text-white mb-1 group-hover/feature:text-neon-cyan transition-colors duration-300">
                              {feature.title}
                            </h5>
                            <p className="text-gray-400 text-sm font-body group-hover/feature:text-gray-300 transition-colors duration-300">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="mb-6 p-4 bg-cyber-dark/50 border border-neon-cyan/30 rounded-lg backdrop-blur-sm inline-block">
            <p className="text-gray-300 font-body">
              <span className="text-neon-cyan">&gt; </span>
              Interested in seeing more of my <span className="text-neon-pink">work</span>?
            </p>
          </div>
          <div>
            <button className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-neon-pink to-neon-cyan text-cyber-dark rounded-lg hover:shadow-neon-glow transition-all duration-300 font-cyber font-bold transform hover:scale-105">
              <Github className="mr-3 group-hover:animate-spin" size={20} />
              VIEW.ALL.PROJECTS
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects