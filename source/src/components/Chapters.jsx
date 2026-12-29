import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Each chapter of the story owns a colour: the progress bar, HUD, cursor and
// selection all follow it, so you always feel where you are in the story.
export const CHAPTERS = [
  { id: 'top', n: '00', t: 'Press start', c: '#2251ff' },
  { id: 'journey', n: '01', t: 'The tour of my life', c: '#ff4f7b' },
  { id: 'build', n: '02', t: 'What I build', c: '#12c9b8' },
  { id: 'quest', n: '03', t: 'Main quest', c: '#ffb020' },
  { id: 'projects', n: '04', t: 'Featured projects', c: '#2251ff' },
  { id: 'more', n: '04+', t: 'Side quests', c: '#ff7a3d' },
  { id: 'badges', n: '05', t: 'Certificates', c: '#ffb020' },
  { id: 'experience', n: '06', t: 'Experience', c: '#ff4f7b' },
  { id: 'skills', n: '07', t: 'Skills', c: '#12c9b8' },
  { id: 'contact', n: '08', t: 'Contact', c: '#ff4f7b' }
];

export default function Chapters() {
  const [i, setI] = useState(0);
  const bar = useRef(null);
  const label = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const root = document.documentElement;
    const sts = CHAPTERS.map((ch, k) => {
      const el = document.getElementById(ch.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        refreshPriority: -1,
        onToggle: self => self.isActive && setI(k)
      });
    }).filter(Boolean);
    const prog = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => gsap.set(bar.current, { scaleX: self.progress })
    });
    root.style.setProperty('--chapter', CHAPTERS[0].c);
    return () => {
      sts.forEach(s => s.kill());
      prog.kill();
    };
  }, []);

  useEffect(() => {
    const ch = CHAPTERS[i];
    gsap.to(document.documentElement, { '--chapter': ch.c, duration: 0.6, ease: 'power2.out' });
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(label.current, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
  }, [i]);

  const ch = CHAPTERS[i];
  return (
    <>
      <div className="chapbar" aria-hidden>
        <span ref={bar} />
      </div>
      <div className={`chaphud ${i === 0 ? 'is-hidden' : ''}`} aria-live="polite">
        <i />
        <span className="chaphud__clip">
          <span ref={label}>
            <b>Ch. {ch.n}</b> {ch.t}
          </span>
        </span>
        <span className="chaphud__dots" aria-hidden>
          {CHAPTERS.slice(1).map((c, k) => (
            <em key={c.id} className={k + 1 <= i ? 'is-on' : ''} style={{ '--c': c.c }} />
          ))}
        </span>
      </div>
    </>
  );
}
