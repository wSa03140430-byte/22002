let audioCtx: AudioContext | null = null;

const getCtx = () => {
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    // Resume context if suspended (browser autoplay policy)
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(e => console.log("Audio resume failed", e));
    }
    return audioCtx;
  } catch (e) {
    console.warn("AudioContext not supported or failed to initialize", e);
    return null;
  }
};

export const playCorrectSound = () => {
  const ctx = getCtx();
  if (!ctx) return;
  
  try {
    const t = ctx.currentTime;
    // Create a cheerful major arpeggio (ding-ding!)
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + i * 0.08);
      
      gain.gain.setValueAtTime(0.1, t + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.3);
      
      osc.start(t + i * 0.08);
      osc.stop(t + i * 0.08 + 0.3);
    });
  } catch (e) {
    console.error("Error playing sound", e);
  }
};

export const playWrongSound = () => {
  const ctx = getCtx();
  if (!ctx) return;
  
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(196.00, t); // G3
    osc.frequency.linearRampToValueAtTime(146.83, t + 0.3); // D3
    
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.linearRampToValueAtTime(0.001, t + 0.3);
    
    osc.start(t);
    osc.stop(t + 0.3);
  } catch (e) {
    console.error("Error playing sound", e);
  }
};

export const playClickSound = () => {
  const ctx = getCtx();
  if (!ctx) return;
  
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t);
    
    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    
    osc.start(t);
    osc.stop(t + 0.1);
  } catch (e) {
    console.error("Error playing sound", e);
  }
};