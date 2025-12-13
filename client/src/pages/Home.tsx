import { motion } from 'framer-motion';
import Scene3D from '@/components/Scene3D';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ExternalLink, Github, Linkedin, Mail, ChevronDown, Database, Brain, BarChart3, Code2 } from 'lucide-react';
import generatedImage from '@assets/generated_images/abstract_3d_data_science_background_with_neon_nodes.png';

const projects = [
  {
    title: "Predictive Market Analysis",
    description: "Machine learning model analyzing financial trends with 94% accuracy using LSTM neural networks.",
    tags: ["Python", "TensorFlow", "Pandas", "React"],
    icon: <BarChart3 className="w-6 h-6 text-emerald-400" />
  },
  {
    title: "Computer Vision Sentinel",
    description: "Real-time object detection system for automated security monitoring using YOLOv8.",
    tags: ["PyTorch", "OpenCV", "FastAPI", "Docker"],
    icon: <Brain className="w-6 h-6 text-pink-400" />
  },
  {
    title: "Genomic Data Explorer",
    description: "Interactive visualization dashboard for exploring complex genomic sequences and mutations.",
    tags: ["D3.js", "BioPython", "WebGL", "Next.js"],
    icon: <Database className="w-6 h-6 text-cyan-400" />
  },
  {
    title: "NLP Sentiment Engine",
    description: "Advanced sentiment analysis tool for social media monitoring using transformer models.",
    tags: ["Hugging Face", "BERT", "Redis", "Celery"],
    icon: <Code2 className="w-6 h-6 text-purple-400" />
  }
];

const skills = {
  "Machine Learning": ["PyTorch", "TensorFlow", "Scikit-learn", "Keras"],
  "Data Engineering": ["SQL", "Spark", "Airflow", "Kafka"],
  "Visualization": ["Tableau", "D3.js", "Plotly", "Three.js"],
  "Languages": ["Python", "R", "TypeScript", "SQL"]
};

export default function Home() {
  return (
    <div className="min-h-screen text-slate-100 selection:bg-indigo-500/30">
      <Scene3D />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-white/5">
        <div className="text-xl font-bold tracking-tighter font-display bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          ALEX.DATA
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl z-10"
        >
          <Badge variant="outline" className="mb-6 border-indigo-500/50 text-indigo-300 backdrop-blur-md px-4 py-1">
            Data Scientist & Visualizer
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-indigo-400 text-glow">
            Turning Data<br />Into Intelligence
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Specializing in machine learning, predictive analytics, and immersive data visualization. 
            Building the bridge between complex algorithms and human understanding.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white border-0 shadow-lg shadow-indigo-500/25">
              View Projects
            </Button>
            <Button size="lg" variant="outline" className="border-slate-700 bg-slate-900/50 backdrop-blur hover:bg-slate-800 text-slate-200">
              Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 px-4 relative z-10 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-white">Selected Works</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card h-full border-slate-800 hover:border-indigo-500/50 transition-all duration-300 group overflow-hidden">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className="p-3 rounded-lg bg-slate-800/50 text-indigo-400 group-hover:text-indigo-300 transition-colors border border-white/5">
                        {project.icon}
                      </div>
                      <ExternalLink className="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-display text-slate-100 group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-slate-800/80 text-slate-300 hover:bg-slate-700">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-white">Technical Arsenal</h2>
              <p className="text-slate-400 mb-8 text-lg">
                Leveraging cutting-edge technologies to extract insights from noise. My toolkit is built for scale, speed, and precision.
              </p>
              
              <div className="space-y-6">
                {Object.entries(skills).map(([category, items], idx) => (
                  <motion.div 
                    key={category}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-sm uppercase tracking-wider text-indigo-400 font-bold mb-3">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded border border-slate-700 bg-slate-900/50 text-slate-300 text-sm font-mono hover:border-indigo-500 hover:text-indigo-300 transition-colors cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl"
            >
              <img 
                src={generatedImage} 
                alt="Data Visualization Abstract" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-sm font-mono text-cyan-400 mb-2"> {'>'} SYSTEM_STATUS: ONLINE</div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-cyan-500 animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 relative z-10 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-white">Let's Collaborate</h2>
          <p className="text-slate-400 mb-8">
            Have a project in mind or want to discuss data strategy? Drop me a line.
          </p>

          <Card className="glass-card border-slate-800 text-left p-6">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Name</label>
                  <Input placeholder="John Doe" className="bg-slate-950/50 border-slate-700 focus:border-indigo-500 text-slate-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email</label>
                  <Input placeholder="john@example.com" className="bg-slate-950/50 border-slate-700 focus:border-indigo-500 text-slate-200" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Message</label>
                <Textarea placeholder="Tell me about your project..." className="bg-slate-950/50 border-slate-700 focus:border-indigo-500 min-h-[120px] text-slate-200" />
              </div>
              <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border-0">
                Send Message <Mail className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-600 text-sm bg-black">
        <p>© {new Date().getFullYear()} Alex.Data. Built with React & Three.js.</p>
      </footer>
    </div>
  );
}
