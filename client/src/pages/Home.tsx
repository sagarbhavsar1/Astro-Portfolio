import { useRef, useMemo, useState, Suspense } from 'react';
import { useFrame, useThree, Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll, Preload } from '@react-three/drei';
import SolarSystemScene from '@/components/SolarSystemScene';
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
    <section className={`h-screen w-screen flex items-center justify-center p-8 ${className}`}>
      <div className="max-w-6xl w-full">
        {children}
      </div>
    </section>
  );
}

function MainContent() {
  return (
    <Scroll html>
      <div className="w-full text-white">
        
        {/* 1. Earth - Home */}
        <Section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="outline" className="border-blue-500/50 text-blue-400 px-4 py-1 text-sm backdrop-blur-md">
                Mission Status: Active
              </Badge>
              <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-400 to-teal-400">
                Alex<br/>Explorer
              </h1>
              <p className="text-xl text-blue-100/80 leading-relaxed max-w-lg">
                Navigating the data universe. Full-stack Data Scientist & Creative Developer based on Earth.
              </p>
              <div className="flex gap-4">
                 <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8">
                   Initialize
                 </Button>
              </div>
            </div>
            {/* Right side is open to see the planet */}
          </div>
        </Section>

        {/* 2. Sun - Skills */}
        <Section>
          <div className="bg-black/40 backdrop-blur-xl p-10 rounded-3xl border border-orange-500/20 max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-8 text-orange-400">Core Power Source</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: "Python", icon: <Code2 className="w-6 h-6"/> },
                { name: "TensorFlow", icon: <Brain className="w-6 h-6"/> },
                { name: "React", icon: <Database className="w-6 h-6"/> },
                { name: "Three.js", icon: <Rocket className="w-6 h-6"/> },
                { name: "SQL", icon: <Database className="w-6 h-6"/> },
                { name: "AWS", icon: <Star className="w-6 h-6"/> },
                { name: "Docker", icon: <Box className="w-6 h-6"/> },
                { name: "Figma", icon: <PenTool className="w-6 h-6"/> }
              ].map((skill, i) => (
                <div key={i} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-orange-950/30 border border-orange-500/10 hover:bg-orange-900/40 transition-colors">
                  <div className="text-orange-300">{skill.icon}</div>
                  <span className="font-mono text-orange-100">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 3. Jupiter - Experience */}
        <Section>
          <div className="flex flex-col md:flex-row gap-8 items-end justify-end w-full">
             <div className="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl border border-slate-700 max-w-xl">
                <h2 className="text-4xl font-bold mb-6 text-amber-200">Orbital Trajectory</h2>
                <div className="space-y-8 relative border-l border-slate-700 ml-3 pl-8">
                  {[
                    { role: "Senior Data Scientist", company: "Nebula Corp", year: "2023 - Present" },
                    { role: "ML Engineer", company: "Star Systems", year: "2021 - 2023" },
                    { role: "Data Analyst", company: "Ground Control", year: "2019 - 2021" }
                  ].map((job, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full bg-slate-800 border-2 border-amber-400" />
                      <h3 className="text-xl font-bold text-white">{job.role}</h3>
                      <div className="text-amber-400 font-mono text-sm mb-1">{job.company}</div>
                      <div className="text-slate-400 text-sm">{job.year}</div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </Section>

        {/* 4. Saturn - Reviews */}
        <Section>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-yellow-900/20 backdrop-blur-sm border-yellow-500/20 text-yellow-100">
                  <CardHeader>
                    <div className="flex text-yellow-400 mb-2"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                    <CardDescription className="text-yellow-200/70">
                      "Alex's ability to visualize complex data is out of this world. Highly recommended!"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="font-bold">- Client {i}</div>
                  </CardContent>
                </Card>
              ))}
           </div>
        </Section>

        {/* 5. Mars - Projects */}
        <Section>
          <div className="w-full max-w-5xl">
            <h2 className="text-5xl font-bold font-display text-red-500 mb-12 text-center">Red Planet Missions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Rover AI", desc: "Autonomous navigation system", tech: "Python, ROS" },
                { title: "Atmosphere Analyze", desc: "Real-time gas detection", tech: "IoT, React" },
                { title: "Colony Base", desc: "Resource management dashboard", tech: "D3.js, Node" },
                { title: "Terraform Sim", desc: "Climate modeling engine", tech: "C++, WebGL" }
              ].map((p, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl bg-red-950/40 border border-red-500/20 hover:border-red-500/50 transition-all p-6">
                  <h3 className="text-2xl font-bold text-red-100 mb-2">{p.title}</h3>
                  <p className="text-red-200/60 mb-4">{p.desc}</p>
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-red-900/50 text-red-300 hover:bg-red-800">{p.tech}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* 6. Uranus - Leadership */}
        <Section>
           <div className="bg-cyan-950/50 backdrop-blur-md p-10 rounded-full border border-cyan-400/30 text-center max-w-2xl mx-auto aspect-square flex flex-col justify-center items-center">
              <Users className="w-16 h-16 text-cyan-400 mb-6" />
              <h2 className="text-3xl font-bold text-cyan-100 mb-4">Team Command</h2>
              <p className="text-cyan-200/80 leading-relaxed text-lg">
                Led a squad of 5 engineers to deploy mission-critical infrastructure. 
                Mentored junior cadets and established code review protocols.
              </p>
           </div>
        </Section>

        {/* 7. Neptune - Education */}
        <Section>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x w-full justify-center">
             <Card className="min-w-[300px] bg-blue-900/30 backdrop-blur border-blue-400/30">
               <CardHeader>
                 <BookOpen className="w-8 h-8 text-blue-400 mb-2" />
                 <CardTitle className="text-blue-100">M.S. Data Science</CardTitle>
                 <CardDescription className="text-blue-300">Space Tech University</CardDescription>
               </CardHeader>
             </Card>
             <Card className="min-w-[300px] bg-blue-900/30 backdrop-blur border-blue-400/30">
               <CardHeader>
                 <Award className="w-8 h-8 text-blue-400 mb-2" />
                 <CardTitle className="text-blue-100">B.S. Computer Science</CardTitle>
                 <CardDescription className="text-blue-300">Institute of Technology</CardDescription>
               </CardHeader>
             </Card>
          </div>
        </Section>

        {/* 8. Venus - Philosophy */}
        <Section>
          <div className="max-w-3xl text-center">
             <h2 className="text-4xl font-display font-bold text-yellow-100 mb-8">Design Philosophy</h2>
             <p className="text-2xl text-yellow-200/80 italic font-serif">
               "Beauty is the harmony of function and form. Like the cosmos, good code should be elegant, efficient, and boundless."
             </p>
          </div>
        </Section>

        {/* 9. Mercury - Contact */}
        <Section>
          <div className="bg-zinc-900/80 backdrop-blur-xl p-8 rounded-2xl border border-zinc-700 max-w-md w-full mx-auto">
             <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
               <Send className="w-6 h-6" /> Transmit Signal
             </h2>
             <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
               <Input placeholder="Identifier" className="bg-zinc-800 border-zinc-600" />
               <Input placeholder="Frequency (Email)" className="bg-zinc-800 border-zinc-600" />
               <Textarea placeholder="Message Payload..." className="bg-zinc-800 border-zinc-600 min-h-[100px]" />
               <Button className="w-full bg-white text-black hover:bg-zinc-200">Launch</Button>
             </form>
          </div>
        </Section>

      </div>
    </Scroll>
  );
}

export default function Home() {
  return (
    <div className="h-screen w-full bg-black">
      {/* Navigation - Sticky */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm border-b border-white/5 bg-black/20">
        <div className="text-xl font-bold tracking-tighter font-display text-white">
          ALEX.SOLAR
        </div>
        <div className="flex gap-6 text-sm font-mono text-blue-200/60 hidden md:flex">
          <span>01. EARTH</span>
          <span>02. SUN</span>
          <span>03. JUPITER</span>
          <span>04. SATURN</span>
          <span>05. MARS</span>
        </div>
        <div className="flex gap-4">
          <Github className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
          <Linkedin className="w-5 h-5 text-white/60 hover:text-white cursor-pointer" />
        </div>
      </nav>

      <Suspense fallback={<Loader />}>
        <Canvas camera={{ position: [0, 0, 0], fov: 60 }} gl={{ antialias: true }}>
          <color attach="background" args={['#000000']} />
          <ScrollControls pages={9} damping={0.3}>
            <SolarSystemScene />
            <MainContent />
          </ScrollControls>
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  );
}
