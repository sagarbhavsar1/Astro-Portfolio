import { useRef, useMemo, useState, Suspense } from 'react';
import { useFrame, useThree, Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll, Preload } from '@react-three/drei';
import SolarSystemScene from '@/components/SolarSystemScene';
import SpaceEffects from '@/components/SpaceEffects';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ExternalLink, Github, Linkedin, Mail, ChevronDown, Database, Brain, BarChart3, Code2, Rocket, Star, Users, Award, BookOpen, Send, Box, PenTool } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

function Loader() {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-black text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="font-mono text-blue-400">Loading Planetary Systems...</p>
      </div>
    </div>
  );
}

// Content Sections mapping to the planets

function Section({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <section className={`h-screen w-screen flex items-center justify-center p-8 snap-center ${className}`}>
      <div className="max-w-6xl w-full">
        {children}
      </div>
    </section>
  );
}

// Global styles for scroll snapping
const ScrollSnapStyles = () => (
  <style>{`
    div[style*="overflow"] {
      scroll-snap-type: y mandatory;
      scroll-behavior: smooth;
    }
  `}</style>
);

function MainContent() {
  return (
    <Scroll html>
      <div className="w-full text-white">

        {/* 1. Earth - Home */}
        <Section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-400 to-teal-400 uppercase">
                SAGAR<br />BHAVSAR
              </h1>
              <p className="text-xl text-blue-100/80 leading-relaxed max-w-lg">
                Data Scientist & AI Engineer harnessing technology, AI, and data to craft impactful solutions and drive innovation in businesses.
              </p>
              <div className="flex gap-4 flex-wrap">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8">
                    View Resume
                  </Button>
                </a>
                <a href="mailto:sb9568@stern.nyu.edu">
                  <Button variant="outline" className="border-blue-400/50 text-blue-300 hover:bg-blue-900/30 rounded-full px-8">
                    Get In Touch
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Sun - Skills */}
        <Section>
          <div className="bg-black/40 backdrop-blur-xl p-10 rounded-3xl border border-orange-500/20 max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8 text-orange-400">Core Power Source</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { name: "Python", icon: <Code2 className="w-6 h-6" /> },
                { name: "SQL", icon: <Database className="w-6 h-6" /> },
                { name: "TensorFlow", icon: <Brain className="w-6 h-6" /> },
                { name: "PyTorch", icon: <Brain className="w-6 h-6" /> },
                { name: "GCP/Vertex AI", icon: <Star className="w-6 h-6" /> },
                { name: "AWS", icon: <Star className="w-6 h-6" /> },
                { name: "Spark", icon: <Rocket className="w-6 h-6" /> },
                { name: "Docker", icon: <Box className="w-6 h-6" /> }
              ].map((skill, i) => (
                <div key={i} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-orange-950/30 border border-orange-500/10 hover:bg-orange-900/40 transition-colors">
                  <div className="text-orange-300">{skill.icon}</div>
                  <span className="font-mono text-orange-100 text-sm">{skill.name}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {["Scikit-learn", "Pandas", "BigQuery", "Snowflake", "Tableau", "Power BI", "Looker", "NLTK", "Flask", "PostgreSQL"].map((skill, i) => (
                <Badge key={i} variant="outline" className="border-orange-500/30 text-orange-200/80 px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. Jupiter - Experience */}
        <Section>
          <div className="flex flex-col md:flex-row gap-8 items-end justify-end w-full">
            <div className="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700 max-w-2xl">
              <h2 className="text-4xl font-bold mb-6 text-amber-200">Orbital Trajectory</h2>
              <div className="space-y-8 relative border-l border-slate-700 ml-3 pl-8">
                {[
                  { role: "Data Scientist & Analyst", company: "Julius", year: "Oct 2024 - Present", desc: "Labor market intelligence, ML clustering on 2M+ jobs, Looker dashboards" },
                  { role: "Analytics Intern", company: "EasyTransfer (Cashfree)", year: "May 2024 - Aug 2024", desc: "Customer segmentation, A/B testing, 15% CTR increase, 20% bounce rate reduction" },
                  { role: "Data Analyst", company: "SMS Group (Esmech)", year: "Jan 2022 - Jan 2023", desc: "Azure ETL pipelines, cohort analysis, 17% forecast accuracy improvement" }
                ].map((job, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-slate-800 border-2 border-amber-400" />
                    <h3 className="text-xl font-bold text-white">{job.role}</h3>
                    <div className="text-amber-400 font-mono text-sm mb-1">{job.company}</div>
                    <div className="text-slate-400 text-sm mb-2">{job.year}</div>
                    <p className="text-slate-300/70 text-sm">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* 4. Saturn - Certifications & Awards */}
        <Section>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-yellow-200 mb-8 text-center">Certifications & Achievements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Palantir Foundry & AIP", desc: "Builders Foundation Certification" },
                { title: "BCG Data Science", desc: "Boston Consulting Group Virtual Internship" },
                { title: "IEEE Publication", desc: "ICECONF'23 Research Paper Award" }
              ].map((cert, i) => (
                <Card key={i} className="bg-yellow-900/20 backdrop-blur-sm border-yellow-500/20 text-yellow-100">
                  <CardHeader>
                    <div className="flex text-yellow-400 mb-2">
                      <Award className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription className="text-yellow-200/70">
                      {cert.desc}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* 5. Mars - Projects */}
        <Section>
          <div className="w-full max-w-5xl">
            <h2 className="text-5xl font-bold font-display text-red-500 mb-12 text-center">Mission Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Cadillac AI Chatbot", desc: "Enhanced NCDB website with Google Flan-T5 + ChromaDB, handling 500+ daily queries. CNN image-to-text with ResNet18.", tech: "Python, AWS, ChromaDB" },
                { title: "PDF to Podcast", desc: "Converts PDF documents into podcasts with 2 AI hosts discussing the content. Intelligent text chunking & audio generation.", tech: "NLP, LLMs, Flask", link: "https://github.com/sagarbhavsar1" },
                { title: "Image De-hazer", desc: "CNN model for image upscaling and dehazing, 90% accuracy. Published in IEEE ICECONF'23.", tech: "TensorFlow, OpenCV, VGG16" },
                { title: "Labor Market Intelligence", desc: "End-to-end clustering workflow for 2M+ jobs using UMAP, HDBSCAN, and vector embeddings.", tech: "BigQuery, Vertex AI, Python" }
              ].map((p, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl bg-red-950/40 border border-red-500/20 hover:border-red-500/50 transition-all p-6">
                  <h3 className="text-2xl font-bold text-red-100 mb-2">{p.title}</h3>
                  <p className="text-red-200/60 mb-4 text-sm">{p.desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary" className="bg-red-900/50 text-red-300 hover:bg-red-800">{p.tech}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Uranus - Leadership */}
        <Section>
          <div className="bg-cyan-950/50 backdrop-blur-md p-10 rounded-3xl border border-cyan-400/30 text-center max-w-3xl mx-auto">
            <Users className="w-16 h-16 text-cyan-400 mb-6 mx-auto" />
            <h2 className="text-3xl font-bold text-cyan-100 mb-6">Leadership & Impact</h2>
            <div className="space-y-6 text-left">
              <div className="border-l-2 border-cyan-400/50 pl-4">
                <h3 className="text-xl font-bold text-cyan-100">Teaching Fellow @ NYU Stern</h3>
                <p className="text-cyan-200/70 text-sm">Course Supervisor for 'Databases for Business Analytics', 'Business Communication' and 'ML for Managers' - teaching MBA & Executive-MBA cohorts</p>
              </div>
              <div className="border-l-2 border-cyan-400/50 pl-4">
                <h3 className="text-xl font-bold text-cyan-100">Vice President - SRM Data Science Club</h3>
                <p className="text-cyan-200/70 text-sm">Organized seminars and hackathons for 300+ students, promoting data science education and community engagement</p>
              </div>
              <div className="border-l-2 border-cyan-400/50 pl-4">
                <h3 className="text-xl font-bold text-cyan-100">National-Level Table Tennis Player</h3>
                <p className="text-cyan-200/70 text-sm">100+ awards across competitions, demonstrating discipline, focus, and competitive excellence</p>
              </div>
            </div>
          </div>
        </Section>

        {/* 7. Neptune - Education */}
        <Section>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x w-full justify-center flex-wrap">
            <Card className="min-w-[320px] bg-blue-900/30 backdrop-blur border-blue-400/30">
              <CardHeader>
                <BookOpen className="w-8 h-8 text-blue-400 mb-2" />
                <CardTitle className="text-blue-100">M.S. Information Systems</CardTitle>
                <CardDescription className="text-blue-300">New York University (Stern & Courant)</CardDescription>
                <p className="text-blue-200/60 text-sm mt-2">Sept 2023 - May 2025</p>
                <p className="text-blue-200/50 text-xs mt-1">ML, Databases, Predictive Analytics, Data Science, DevOps</p>
              </CardHeader>
            </Card>
            <Card className="min-w-[320px] bg-blue-900/30 backdrop-blur border-blue-400/30">
              <CardHeader>
                <Award className="w-8 h-8 text-blue-400 mb-2" />
                <CardTitle className="text-blue-100">B.S. Computer Science</CardTitle>
                <CardDescription className="text-blue-300">SRM Institute of Science and Technology</CardDescription>
                <p className="text-blue-200/60 text-sm mt-2">Aug 2019 - Jun 2023</p>
                <p className="text-blue-200/50 text-xs mt-1">Chennai, India</p>
              </CardHeader>
            </Card>
          </div>
        </Section>

        {/* 8. Venus - Philosophy / About */}
        <Section>
          <div className="max-w-3xl text-center mx-auto">
            <h2 className="text-4xl font-display font-bold text-yellow-100 mb-8">About Me</h2>
            <p className="text-xl text-yellow-200/80 leading-relaxed mb-6">
              My journey with technology started with curiosity: <em>how can data help solve problems?</em> Over the years, this curiosity turned into a career, blending technical expertise with a passion for impact.
            </p>
            <p className="text-lg text-yellow-200/60 leading-relaxed">
              When I'm not deep into data, you'll find me on the table tennis court. Playing at the national level for over a decade has taught me about staying focused, disciplined, and delivering powerful performances.
            </p>
            <div className="mt-8">
              <Badge variant="outline" className="border-yellow-400/50 text-yellow-200 px-4 py-2 text-lg">
                If I had to summarize my trait in one word: <strong>Conscientious</strong>
              </Badge>
            </div>
          </div>
        </Section>

        {/* 9. Mercury - Contact */}
        <Section>
          <div className="bg-zinc-900/80 backdrop-blur-xl p-8 rounded-2xl border border-zinc-700 max-w-md w-full mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
              <Send className="w-6 h-6" /> Let's Connect
            </h2>
            <div className="space-y-4 mb-6">
              <a href="mailto:sb9568@stern.nyu.edu" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
                <span>sb9568@stern.nyu.edu</span>
              </a>
              <a href="https://www.linkedin.com/in/sagarbhavsar1/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
                <span>linkedin.com/in/sagarbhavsar1</span>
              </a>
              <a href="https://github.com/sagarbhavsar1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-zinc-300 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
                <span>github.com/sagarbhavsar1</span>
              </a>
            </div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Your Name" className="bg-zinc-800 border-zinc-600" />
              <Input placeholder="Your Email" className="bg-zinc-800 border-zinc-600" />
              <Textarea placeholder="Your Message..." className="bg-zinc-800 border-zinc-600 min-h-[100px]" />
              <Button className="w-full bg-white text-black hover:bg-zinc-200">Send Message</Button>
            </form>
          </div>
        </Section>

      </div>
    </Scroll>
  );
}

// Helper to scroll to section
const scrollToSection = (index: number) => {
  // Drei's ScrollControls creates a container with overflow hidden/auto
  // We target the one that handles scrolling
  const scrollContainer = document.querySelector('div[style*="overflow"]') || document.body;
  const targetTop = window.innerHeight * index;

  scrollContainer.scrollTo({
    top: targetTop,
    behavior: 'smooth'
  });
};

export default function Home() {
  return (
    <div className="h-screen w-full bg-black">
      <ScrollSnapStyles />
      {/* Navigation - Sticky */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-white/5 bg-black/20">
        <div className="text-xl font-bold tracking-tighter font-display text-white cursor-pointer" onClick={() => scrollToSection(0)}>
          SAGAR.DEV
        </div>
        <div className="flex gap-6 text-sm font-mono text-blue-200/60 hidden md:flex">
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => scrollToSection(0)}>01. HOME</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => scrollToSection(1)}>02. SKILLS</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => scrollToSection(2)}>03. EXPERIENCE</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => scrollToSection(4)}>04. PROJECTS</span>
          <span className="hover:text-white cursor-pointer transition-colors" onClick={() => scrollToSection(8)}>05. CONTACT</span>
        </div>
        <div className="flex gap-4 items-center">
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="hidden md:flex bg-blue-600 hover:bg-blue-700 text-white rounded-full">
              Resume
            </Button>
          </a>
          <a href="https://github.com/sagarbhavsar1" target="_blank" rel="noopener noreferrer">
            <Github className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
          </a>
          <a href="https://www.linkedin.com/in/sagarbhavsar1/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
          </a>
        </div>
      </nav>

      <Suspense fallback={<Loader />}>
        <Canvas
          camera={{ position: [0, 0, 0], fov: 60 }}
          gl={{
            antialias: true,
            toneMapping: 3, // ACESFilmicToneMapping
            toneMappingExposure: 1.2
          }}
          dpr={[1, 2]}
        >
          <color attach="background" args={['#020208']} />
          <fog attach="fog" args={['#020208', 100, 400]} />
          <ScrollControls pages={9} damping={0.3}>
            <SolarSystemScene />
            <MainContent />
          </ScrollControls>
          <SpaceEffects
            enableBloom={true}
            enableVignette={true}
            enableChromaticAberration={true}
            bloomIntensity={1.2}
          />
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  );
}
