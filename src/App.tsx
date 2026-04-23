import { motion } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  BrainCircuit, 
  Database, 
  Layers, 
  ChevronRight,
  ExternalLink,
  Code2,
  Twitch
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight text-on-surface">
            Nguyễn Thiện Đức
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="font-medium text-primary border-b-2 border-primary px-1 py-1">Giới thiệu</a>
            <a href="#skills" className="font-medium text-on-surface-variant hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="font-medium text-on-surface-variant hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="font-medium text-on-surface-variant hover:text-primary transition-colors">Contact</a>
          </div>
          <a
            href="https://drive.google.com/file/d/1xFHWDQjRzWJWMbK-dKmNUIboHn3i95pr/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="bg-primary-container text-on-primary px-6 py-2 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity active:scale-95"
          >
            Resume
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="section-padding pt-40 md:pt-48 flex flex-col md:flex-row items-center justify-between gap-12" id="hero">
          <motion.div 
            className="flex-1 space-y-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed text-primary text-sm font-semibold tracking-wide uppercase">
              Hi, mình là Nguyễn Thiện Đức
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight">
              Aspiring AI & <br/>Data Engineer
            </h1>
            <p className="text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Mình xây dựng các hệ thống thông minh, chuyên về Computer Vision và Graph Neural Networks, đồng thời yêu thích giải quyết các bài toán dữ liệu phức tạp.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="btn-primary flex items-center gap-2">
                View Projects
              </a>
              <a href="#contact" className="btn-outline flex items-center gap-2">
                Contact Me
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex-1 w-full flex justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full max-w-md aspect-square rounded-[2.5rem] bg-surface-container-high p-4 overflow-hidden group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvJjRvAdZ1S2Aaf8dsq_VqkU3lSokZ0Kao-T-cJGxBDD06awjGfRyFJx1EMSysQ3KFEeVIyDjjNrfGW99jSrWfqx3ct2DKH-Ye_I82PlRWIX3MkbiJIHLz_OJF-sQWR7eCzvjsTfzMecH9dp5q6Pj0rIxDupHkoQBzKGeBqWzfEwkhrsaXW4rQWaUXi1kmsdV9WGn6lsstTLd-QnWWU3pO4XrKp0FLc_Gx9hKhFol2IwLHTZYCaFwk0kdT_PzJylceFKDwM3hlkUi0" 
                alt="AI Data Streams Visualization"
                className="w-full h-full object-cover rounded-3xl shadow-xl transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section className="bg-white" id="about">
          <div className="section-padding flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              className="flex-1 w-full"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYJXOBnTkfTn4A0aTas6R9RFpRNjyGxfhMABUz5-k648IVhTnpEN8uves5Fr8FlrgDW7gnY_sDMDxyWK8Y6lqwF0rVixp9FXtJrr3RrJhbHF-8PDISURvnGvZaipfRhnSQ6mQmZKiWRRSGUQNegLCjnT8CMiQC8hNQ0LCI81JT585JuXxkp2h29_9eekKehZVy_Dq23-uaqZxV9hPmFGJhv82_6tYCeK2nlfM1khT4UG-IL0IUKm8z_6W-gyxMZzl7__eN08FYZDJx" 
                alt="Workspace"
                className="w-full h-auto object-cover rounded-[2rem] shadow-2xl border border-surface-container-high"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <motion.div 
              className="flex-1 space-y-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold tracking-tight">Giới thiệu bản thân</h2>
              <div className="space-y-4 text-on-surface-variant leading-relaxed">
                <p>
                  Mình là sinh viên tại Đại học Văn Lang, có niềm đam mê mạnh mẽ với Trí tuệ nhân tạo, Machine Learning và xây dựng trải nghiệm người dùng trực quan.
                </p>
                <p>
                  Hành trình học tập của mình được thúc đẩy bởi mong muốn kết nối các mô hình thuật toán phức tạp với những ứng dụng thực tiễn. Mình phát huy tốt nhất trong môi trường nơi kỹ thuật dữ liệu kết hợp cùng tư duy giải quyết vấn đề sáng tạo.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Technical Arsenal */}
        <section className="section-padding space-y-12" id="skills">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Technical Arsenal</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">Tools and technologies I use to bring intelligent systems to life.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              className="bento-card relative overflow-hidden"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="size-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container mb-6">
                <BrainCircuit size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI & ML</h3>
              <div className="flex flex-wrap gap-2">
                {["YOLO", "CNN", "GNN", "Computer Vision"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-full bg-white text-sm font-medium text-on-surface-variant border border-surface-container-high shadow-sm">{skill}</span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="bento-card md:col-span-2"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="size-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container mb-6">
                <Database size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Data & Backend</h3>
              <div className="flex flex-wrap gap-2">
                {["Python", "SQL", "Supabase", "Data Integration"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-full bg-white text-sm font-medium text-on-surface-variant border border-surface-container-high shadow-sm">{skill}</span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="bento-card md:col-span-3"
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="size-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container mb-6">
                <Layers size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">UI/UX & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {["Figma", "Cursor", "Web Development"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-full bg-white text-sm font-medium text-on-surface-variant border border-surface-container-high shadow-sm">{skill}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="bg-white border-y border-surface-container-high" id="projects">
          <div className="section-padding space-y-12">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-on-surface-variant">A selection of my recent technical endeavors.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "AI Medication Recognition for the Visually Impaired",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB4bAM_i8se-q74Qa-fcwR4JHfGH0JTpxgYXPXppJCWfsOpA6ogu3J-A_U5TW0gmibhYEREPdVxXPQU3CuovzmuLWycR6uKfTZL80m6fkW5C5_52F2rfIFX2STGaDgW4uTml2MO1XE44OcIvFjf1wIpwyiHUsgCYwRjG9H1C9QiQni_uuyAP1nT0zTi-FFCcId9flVJpYphfAjNtkhjbpIEgf83QCHaGeDtyCxzYKwapOeDFckJNOLemA5NUS3LPcoghH5Pzqybp4j",
                  tags: ["YOLOv8", "GNN", "Computer Vision"]
                },
                {
                  title: "Real-time Gold Price Tracker",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIjDjzpNN_GosFMbW6LNcytT_77iIzuawAaPpRp2Nh7h-SWV7XDTYqGV2WllQmzSD_qkFO72vpw1qiYqEgLpR5YIbaH8uP6AbJJk96nwjdoKzslPRANd9fbdYIgX3ug78MvcghvoJH6BIwx182-Lr5mRjfqsqf_5foKPJFBehltuowjnPJDA3JxNMV2nxaNfU13AeQ8XGvL3o26uYsNQ05hlCC8HZIR5ApqUnDAnb70MocqtccnXbndZZSNN3EBZIER022HKXlktUR",
                  tags: ["Supabase", "SQL", "API"]
                },
                {
                  title: "Waste Classification System",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi3kzyiAsHW0o3zD6L1bn2tVwLSnDsdQIzRm2QkMPIQsoiWaA5LnB7A3JQUNrTsQBw50S9Z5DhLAl2MGsz4VV4nWRFB2ZFTMhdygUPJXI0ZdeoRkdQ3VtjoBDirsDw458N7i8UfrsMuetKc4WvSEyzkJoizntsKIfKF568ilZvICenU7Afj8SQDDzuoGTvy4Y66kPQSPbcxVyvy31fr43nrglUrkE8kOhREaUfwVvAZD71txBuWRy4oO7E1yMZfxV_9lyO_qZmjWnL",
                  tags: ["CNN", "Deep Learning", "Colab"]
                }
              ].map((project, idx) => (
                <motion.div 
                  key={project.title}
                  className="project-card group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="h-56 overflow-hidden bg-surface-container-high relative">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button className="p-3 bg-white rounded-full text-primary shadow-lg"><ExternalLink size={20} /></button>
                      <button className="p-3 bg-white rounded-full text-primary shadow-lg"><Github size={20} /></button>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{project.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-surface-container-high rounded-md text-on-surface-variant">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex justify-center pt-8">
              <button className="group flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all">
                Archive <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding max-w-2xl text-center space-y-12" id="contact">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Contact Information</h2>
            <p className="text-on-surface-variant">Nếu bạn muốn hợp tác hoặc có câu hỏi, hãy để lại lời nhắn bên dưới.</p>
          </div>

          <form className="text-left space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">Name</label>
              <input type="text" placeholder="JDuc" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">Email</label>
              <input type="email" placeholder="JDuc@gmail.com" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-1">Message</label>
              <textarea placeholder="How can I help you?" rows={5} className="input-field resize-none"></textarea>
            </div>
            <button type="submit" className="btn-primary w-full md:w-auto md:px-12 flex items-center justify-center gap-2">
              Send Message
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-surface-container-high py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-lg font-bold tracking-tight">Nguyễn Thiện Đức</h3>
            <p className="text-sm text-on-surface-variant flex items-center gap-2 justify-center md:justify-start">
              © 2026 Nguyễn Thiện Đức. Built for <BrainCircuit size={14} className="text-primary"/> Data & AI.
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://www.linkedin.com/in/carlos-%C4%91%E1%BB%A9c-77646a310/" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110"><Linkedin size={22} /></a>
            <a href="https://github.com/Duc-bug" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110"><Github size={22} /></a>
            <a href="https://drive.google.com/drive/folders/1USDsGAV1EJP0krmkUm2NBHNnD9_WBYcU?usp=sharing" target="_blank" rel="noreferrer" aria-label="Google Drive" className="transition-all hover:scale-110">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 87.3 78" aria-hidden="true">
                <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/>
                <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47"/>
                <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/>
                <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/>
                <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/>
                <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/>
              </svg>
            </a>
            <a href="mailto:nthienduc5@gmail.com" className="text-on-surface-variant hover:text-primary transition-all hover:scale-110"><Mail size={22} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
