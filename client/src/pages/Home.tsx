import { motion } from 'framer-motion';
import Scene3D from '@/components/Scene3D';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ExternalLink, Github, Linkedin, Mail, ChevronDown, Database, Brain, BarChart3, Code2 } from 'lucide-react';
import generatedImage from '@assets/generated_images/abstract_black_and_orange_magma_data_visualization.png';

const projects = [
  {
    title: "Predictive Market Analysis",
    description: "Machine learning model analyzing financial trends with 94% accuracy using LSTM neural networks.",
    tags: ["Python", "TensorFlow", "Pandas", "React"],
    icon: <BarChart3 className="w-6 h-6 text-orange-400" />
  },
  {
    title: "Computer Vision Sentinel",
    description: "Real-time object detection system for automated security monitoring using YOLOv8.",
    tags: ["PyTorch", "OpenCV", "FastAPI", "Docker"],
    icon: <Brain className="w-6 h-6 text-red-400" />
  },
  {
    title: "Genomic Data Explorer",
    description: "Interactive visualization dashboard for exploring complex genomic sequences and mutations.",
    tags: ["D3.js", "BioPython", "WebGL", "Next.js"],
    icon: <Database className="w-6 h-6 text-amber-400" />
  },
  {
    title: "NLP Sentiment Engine",
    description: "Advanced sentiment analysis tool for social media monitoring using transformer models.",
    tags: ["Hugging Face", "BERT", "Redis", "Celery"],
    icon: <Code2 className="w-6 h-6 text-orange-600" />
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
    <div className="min-h-screen text-slate-100 selection:bg-orange-500/30 font-sans">
      <Scene3D />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-orange-500/10">
        <div className="text-xl font-bold tracking-tighter font-display bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-500">
          ALEX.DATA
        </div>
        <div className="flex gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-orange-400 transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-orange-400 transition-colors">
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
          <Badge variant="outline" className="mb-6 border-orange-500/50 text-orange-400 backdrop-blur-md px-4 py-1">
            Data Scientist & Visualizer
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-orange-200 to-orange-500 text-glow">
            Igniting Data<br />Into Intelligence
          </h1>
          <p className="text-lg md:text-xl text-stone-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Specializing in machine learning, predictive analytics, and immersive data visualization. 
            Building the bridge between complex algorithms and human understanding.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white border-0 shadow-lg shadow-orange-500/25">
              View Projects
            </Button>
            <Button size="lg" variant="outline" className="border-stone-800 bg-black/40 backdrop-blur hover:bg-stone-900 text-stone-300 hover:text-orange-400 hover:border-orange-500/30 transition-all">
              Contact Me
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-stone-600"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-white">Selected Works</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full" />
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
                <Card className="glass-card h-full border-stone-800 hover:border-orange-500/50 transition-all duration-300 group overflow-hidden">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <div className="p-3 rounded-lg bg-stone-900/80 text-orange-400 group-hover:text-orange-300 transition-colors border border-orange-500/10">
                        {project.icon}
                      </div>
                      <ExternalLink className="w-5 h-5 text-stone-600 group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-display text-stone-100 group-hover:text-orange-300 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-stone-400">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="bg-stone-900/80 text-stone-300 hover:bg-stone-800 border border-transparent hover:border-orange-500/20">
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
      <section className="py-24 px-4 relative z-10 bg-gradient-to-b from-transparent to-stone-950/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-white">Technical Arsenal</h2>
              <p className="text-stone-400 mb-8 text-lg">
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
                    <h3 className="text-sm uppercase tracking-wider text-orange-500 font-bold mb-3">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map(skill => (
                        <span key={skill} className="px-3 py-1 rounded border border-stone-800 bg-stone-900/50 text-stone-300 text-sm font-mono hover:border-orange-500 hover:text-orange-300 transition-colors cursor-default hover:shadow-[0_0_10px_rgba(249,115,22,0.2)]">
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
              className="relative h-[400px] rounded-2xl overflow-hidden border border-stone-800 shadow-2xl group"
            >
              <img 
                src={generatedImage} 
                alt="Data Visualization Abstract" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-sm font-mono text-orange-500 mb-2"> {'>'} SYSTEM_STATUS: ONLINE</div>
                <div className="h-1 bg-stone-800 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-orange-500 animate-pulse shadow-[0_0_10px_#f97316]" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 relative z-10">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-white">Let's Collaborate</h2>
          <p className="text-stone-400 mb-8">
            Have a project in mind or want to discuss data strategy? Drop me a line.
          </p>

          <Card className="glass-card border-stone-800 text-left p-6">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-300">Name</label>
                  <Input placeholder="John Doe" className="bg-stone-950/50 border-stone-800 focus:border-orange-500 text-stone-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-300">Email</label>
                  <Input placeholder="john@example.com" className="bg-stone-950/50 border-stone-800 focus:border-orange-500 text-stone-200" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-stone-300">Message</label>
                <Textarea placeholder="Tell me about your project..." className="bg-stone-950/50 border-stone-800 focus:border-orange-500 min-h-[120px] text-stone-200" />
              </div>
              <Button className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white border-0 shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                Send Message <Mail className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <footer className="py-8 text-center text-stone-700 text-sm bg-black border-t border-white/5">
        <p>© {new Date().getFullYear()} Alex.Data. Built with React & Three.js.</p>
      </footer>
    </div>
  );
}
