import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// --- VIDEO PLACEHOLDER COMPONENT ---
const VideoPlaceholder = ({ title, lang }) => {
  return (
    <div className="relative w-full aspect-video bg-gray-100 rounded-2xl shadow-2xl overflow-hidden border border-[#38567A]/10 group cursor-pointer">
      <video className="w-full h-full object-cover bg-[#38567A]/5" loop muted playsInline>
        {/* <source src="video.mp4" type="video/mp4" /> */}
      </video>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm text-[#38567A] rounded-full w-20 h-20 flex items-center justify-center shadow-2xl border-4 border-white group-hover:scale-110 transition-transform duration-300">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white cursor-pointer hover:bg-white/30 transition-colors">
           <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        </div>
        <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full w-1/4 bg-[#38567A] rounded-full"></div>
        </div>
        <span className="text-white text-sm font-medium tracking-wider">1:24 / 5:00</span>
      </div>
      
      <div className="absolute top-4 left-4 bg-white/90 text-[#38567A] px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
        {title}
      </div>
    </div>
  );
};

// --- SCROLL SECTION COMPONENT (GSAP ANIMATION) ---
const ScrollSection = ({ id, children, className = "" }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    if (!sectionRef.current || !contentRef.current) return;

    gsap.fromTo(contentRef.current, 
      { y: 150, opacity: 0 },
      { y: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "center center", scrub: 1 }
      }
    );

    gsap.fromTo(contentRef.current, 
      { y: 0, opacity: 1 },
      { y: -150, opacity: 0, ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "center center", end: "bottom top", scrub: 1 }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id={id} ref={sectionRef} className={`study-section relative min-h-screen w-full flex items-center justify-center py-24 bg-white z-10 scroll-snap-align-start ${className}`}>
      <div ref={contentRef} className="w-full max-w-5xl mx-auto px-6 md:px-12 flex flex-col gap-10">
        {children}
      </div>
    </section>
  );
};

// --- CONTENT DICTIONARY (AR & EN) ---
const t = {
  ar: {
    dir: 'rtl',
    langBtn: 'English',
    hero: {
      badge: 'مرحباً بك في',
      title: 'Study Flow',
      subtitle: 'مجتمعك الأكاديمي للتركيز والتفوق',
      desc: 'مجتمع تعليمي يجمع بين التركيز والتعاون. انغمس، تعلم مع الآخرين، وارتقِ برحلتك الأكاديمية.',
      btn: 'انضم للسيرفر'
    },
    ethos: {
      badge: 'عن السيرفر',
      title: 'ما هو Study Flow؟',
      p1: 'سيرفر Study Flow هو مجتمع تعليمي موجه للطلاب، يسعى لتغيير مفهوم المذاكرة الفردية والتقليدية إلى تجربة تفاعلية ممتعة. نهدف إلى توفير بيئة دراسية متكاملة تجمع بين التركيز، الدعم الأكاديمي، وتوفير المراجع، لمساعدتك على الاستمرارية وتحقيق أعلى الدرجات بدون تشتيت.',
      featuresTitle: 'المميزات الأساسية',
      f1: 'غرف مذاكرة صامتة وتفاعلية (Study Rooms): قنوات صوتية مخصصة للتركيز تعتمد على تقنيات إدارة الوقت مثل Pomodoro، لضمان الالتزام بجلسات مذاكرة عميقة بجانب زملائك.',
      f2: 'ملخصات ومصادر تعليمية متجددة: مكتبة شاملة تحتوي على ملخصات للمواد، مذكرات، واختبارات تفاعلية تمكّنك من مراجعة دروسك بأعلى كفاءة.',
      f3: 'دعم أكاديمي وإجابة الاستفسارات: مساحات مخصصة لطرح الأسئلة الصعبة في مختلف المواد والتخصصات، مع إمكانية الوصول لإجابات شافيّة وسريعة من زملائك والفريق الأكاديمي.',
      f4: 'تحديات وأنظمة تحفيز: مسابقات دراسية وتتبع للتقدم اليومي تشجعك على بناء عادات دراسية منتظمة وتكافئ الطلاب الأكثر التزاماً.',
      f5: 'بيئة منظمة وآمنة: إدارة متواجدة باستمرار لضمان توفير بيئة هادئة ومحترمة خالية من المشتتات والضوضاء.',
      visionTitle: 'رؤيتنا',
      visionP: 'نحن نؤمن بأن رحلة التعلم تكون أسهل وأكثر فاعلية عندما تكون جزءاً من مجتمع يدعمك ويدفعك للإمام. في Study Flow، لن تضطر للمذاكرة بمفردك بعد اليوم.',
      videoTitle: 'نظرة عامة على المجتمع'
    },
    f1: {
      badge: 'الميزة الأولى',
      title: 'غرف المذاكرة المنظمة (Pomodoro)',
      desc: 'في قنواتنا الصوتية المخصصة، نقوم بتشغيل مؤقتات Pomodoro متزامنة. ادرس لمدة 25 دقيقة في صمت تام، ثم خذ استراحة لمدة 5 دقائق للدردشة أو الاسترخاء.',
      def: 'تقنية Pomodoro هي طريقة لإدارة الوقت تقسم العمل إلى فترات (عادة 25 دقيقة) مفصولة براحات قصيرة، لتدريب عقلك على التركيز المكثف.',
      videoTitle: 'غرف التركيز'
    },
    f2: {
      badge: 'الميزة الثانية',
      title: ' تشانلات الجيمرز  ',
      desc: ' تشانلات للفصل من ساعات المذاكره الطويله و الاستمتاع و تكوين الاصدقاء',
      def: 'جيمرز يعني الناس اللي بتلعب العاب',
      videoTitle: 'جولة الجيمرز'
    },
    cta: {
      title: 'جاهز للبدء؟',
      desc: 'انضم لأكثر من 25,000 طالب غيروا عاداتهم الدراسية. ابدأ رحلتك نحو التركيز اليوم.',
      btn: 'انضم لمجتمع Study Flow'
    },
    footer: 'تطوير: Sayed'
  },
  en: {
    dir: 'ltr',
    langBtn: 'العربية',
    hero: {
      badge: 'Welcome to',
      title: 'Study Flow',
      subtitle: 'Your Academic Community for Focus & Excellence',
      desc: 'An educational community where focus meets collaboration. Dive in, learn together, and elevate your academic journey.',
      btn: 'Join the Discord'
    },
    ethos: {
      badge: 'The Ethos',
      title: 'What is Study Flow?',
      p1: 'Study Flow is an educational community aimed at students, seeking to change the concept of traditional solo studying into an interactive and enjoyable experience. We provide a comprehensive study environment combining focus, academic support, and resources to help you maintain momentum and achieve top grades.',
      featuresTitle: 'Core Features',
      f1: 'Silent & Interactive Study Rooms: Voice channels dedicated to focus using time management techniques like Pomodoro to ensure deep study sessions alongside peers.',
      f2: 'Updated Summaries & Resources: A comprehensive library containing subject summaries, notes, and interactive tests for highly efficient reviews.',
      f3: 'Academic Support & Q&A: Dedicated spaces for asking difficult questions across subjects, with quick and clear answers from peers and the academic team.',
      f4: 'Challenges & Motivation Systems: Study competitions and daily progress tracking to encourage regular study habits and reward committed students.',
      f5: 'Organized & Safe Environment: Active moderation to ensure a quiet, respectful space free from distractions.',
      visionTitle: 'Our Vision',
      visionP: 'We believe the learning journey is easier and more effective when you are part of a supportive community. With Study Flow, you will never have to study alone again.',
      videoTitle: 'Community Overview'
    },
    f1: {
      badge: 'Feature 01',
      title: 'Structured Pomodoro Sessions',
      desc: 'In our dedicated voice channels, we run synchronized Pomodoro timers. Work for 25 minutes in focused silence, then take a 5-minute break.',
      def: 'The Pomodoro Technique is a time management method that breaks work into intervals (typically 25 minutes) separated by short breaks.',
      videoTitle: 'Pomodoro Focus Rooms'
    },
    f2: {
      badge: 'Feature 02',
      title: 'Gaming Channels',
      desc: 'Channels to take a break from long study hours, have fun, and make new friends',
      def: 'gamers means the peapole who play games',
      videoTitle: 'Gamers Tour'
    },
    cta: {
      title: 'Ready to Flow?',
      desc: 'Join over 25,000 students who have transformed their study habits. Find your flow state today.',
      btn: 'Join the Study Flow Community'
    },
    footer: 'Developed by Sayed'
  }
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [lang, setLang] = useState('ar');
  const c = t[lang];
  const discordLink = "https://discord.gg/studyflow";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Cairo:wght@300;400;500;600;700;800&display=swap');
        body { font-family: ${lang === 'ar' ? 'Cairo' : 'Poppins'}, sans-serif; background-color: #FFFFFF; margin: 0; }
        html { scroll-snap-type: y proximity; scroll-behavior: smooth; }
        .scroll-snap-align-start { scroll-snap-align: start; }
        
        .bg-blob {
          position: absolute; border-radius: 50%; filter: blur(80px);
          opacity: 0.4; animation: float 8s infinite ease-in-out;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -40px) scale(1.1); }
        }
      `}</style>

      <div className="relative w-full bg-white" dir={c.dir}>
        
        {/* Language Toggle Button */}
        <button 
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="fixed top-6 right-6 z-50 bg-[#38567A] text-white px-4 py-2 rounded-lg shadow-lg hover:bg-[#2A3F5A] transition-colors font-semibold text-sm"
        >
          {c.langBtn}
        </button>

        {/* --- HERO SECTION --- */}
        <section className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden bg-white z-0 scroll-snap-align-start">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#38567A] bg-blob"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#9DB4CC] bg-blob" style={{animationDelay: '2s'}}></div>

          <div className="relative z-20 px-6 flex flex-col items-center gap-6 bg-white/40 backdrop-blur-md p-10 rounded-3xl border border-[#38567A]/10 shadow-2xl max-w-3xl">
            <span className="text-[#38567A] font-medium tracking-widest text-sm uppercase">{c.hero.badge}</span>
            <h1 className="text-6xl md:text-7xl font-extrabold text-[#38567A] tracking-tight">{c.hero.title}</h1>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-700">{c.hero.subtitle}</h2>
            <p className="text-lg md:text-xl text-gray-600 font-light max-w-2xl">{c.hero.desc}</p>
            <a href={discordLink} target="_blank" rel="noopener noreferrer" className="mt-4 px-8 py-4 bg-[#38567A] text-white font-bold rounded-xl shadow-lg hover:bg-[#2A3F5A] transition-colors duration-200 text-lg">
              {c.hero.btn}
            </a>
            <div className="mt-2 text-sm text-gray-500 animate-bounce flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
              {lang === 'ar' ? 'اسحب للأسفل' : 'Scroll to explore'}
            </div>
          </div>
        </section>

        {/* --- ETHOS SECTION --- */}
        <ScrollSection id="ethos">
          <div className="text-center max-w-4xl mx-auto flex flex-col gap-8">
            <div>
              <span className="text-[#38567A] font-semibold uppercase tracking-widest text-sm mb-4 block">{c.ethos.badge}</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#38567A] mb-6">{c.ethos.title}</h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">{c.ethos.p1}</p>
            </div>
            
            <div className="text-left md:text-center bg-gray-50 p-8 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold text-[#38567A] mb-6">{c.ethos.featuresTitle}</h3>
              <ul className="flex flex-col gap-4 text-gray-700 text-lg leading-relaxed">
                <li className="border-r-4 border-[#38567A] pr-4 bg-white p-4 rounded-lg shadow-sm">{c.ethos.f1}</li>
                <li className="border-r-4 border-[#38567A] pr-4 bg-white p-4 rounded-lg shadow-sm">{c.ethos.f2}</li>
                <li className="border-r-4 border-[#38567A] pr-4 bg-white p-4 rounded-lg shadow-sm">{c.ethos.f3}</li>
                <li className="border-r-4 border-[#38567A] pr-4 bg-white p-4 rounded-lg shadow-sm">{c.ethos.f4}</li>
                <li className="border-r-4 border-[#38567A] pr-4 bg-white p-4 rounded-lg shadow-sm">{c.ethos.f5}</li>
              </ul>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-[#38567A] mb-4">{c.ethos.visionTitle}</h3>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed italic">{c.ethos.visionP}</p>
            </div>
          </div>
          <VideoPlaceholder title={c.ethos.videoTitle} lang={lang} />
        </ScrollSection>

        {/* --- FEATURE 1: POMODORO --- */}
        <ScrollSection id="sessions">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-4">
              <span className="text-[#38567A] font-semibold uppercase tracking-widest text-sm">{c.f1.badge}</span>
              <h2 className="text-4xl font-bold text-[#38567A]">{c.f1.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{c.f1.desc}</p>
              <p className="text-base text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                <span className="font-semibold text-[#38567A]">{lang === 'ar' ? 'تعريف: ' : 'Definition: '}</span> {c.f1.def}
              </p>
            </div>
            <VideoPlaceholder title={c.f1.videoTitle} lang={lang} />
          </div>
        </ScrollSection>

        {/* --- FEATURE 2: RESOURCES --- */}
        <ScrollSection id="resources">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`md:order-2 flex flex-col gap-4`}>
              <span className="text-[#38567A] font-semibold uppercase tracking-widest text-sm">{c.f2.badge}</span>
              <h2 className="text-4xl font-bold text-[#38567A]">{c.f2.title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{c.f2.desc}</p>
              <p className="text-base text-gray-500 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                <span className="font-semibold text-[#38567A]">{lang === 'ar' ? 'تعريف: ' : 'Definition: '}</span> {c.f2.def}
              </p>
            </div>
            <div className="md:order-1">
              <VideoPlaceholder title={c.f2.videoTitle} lang={lang} />
            </div>
          </div>
        </ScrollSection>

        {/* --- CALL TO ACTION SECTION --- */}
        <ScrollSection id="join" className="!py-16">
          <div className="text-center flex flex-col items-center gap-8">
            <h2 className="text-5xl md:text-6xl font-extrabold text-[#38567A]">{c.cta.title}</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">{c.cta.desc}</p>
            <a href={discordLink} target="_blank" rel="noopener noreferrer" className="px-10 py-5 bg-[#38567A] text-white font-bold rounded-xl shadow-2xl hover:bg-[#2A3F5A] transition-all duration-200 text-xl hover:scale-105">
              {c.cta.btn}
            </a>
            
            <div className="mt-12 pt-8 border-t border-gray-200 w-full text-center">
              <p className="text-gray-500 text-sm font-semibold tracking-wider">
                © {new Date().getFullYear()} Study Flow. 
              </p>
              <p className="text-[#38567A] text-md font-bold mt-2">
                {c.footer}
              </p>
            </div>
          </div>
        </ScrollSection>

      </div>
    </>
  );
}