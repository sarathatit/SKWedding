import { useRef, useState } from "react";

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const stopMusic = () => {
    const current = audioRef.current;
    if (!current) {
      return;
    }

    current.gain.gain.cancelScheduledValues(current.context.currentTime);
    current.gain.gain.linearRampToValueAtTime(0, current.context.currentTime + 0.35);
    window.setTimeout(() => {
      current.oscillators.forEach((oscillator) => oscillator.stop());
      current.context.close();
      audioRef.current = null;
    }, 420);
    setIsPlaying(false);
  };

  const startMusic = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      return;
    }

    const context = new AudioContext();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();
    const notes = [261.63, 329.63, 392, 523.25];
    const oscillators = notes.map((frequency, index) => {
      const oscillator = context.createOscillator();
      const noteGain = context.createGain();
      oscillator.type = index % 2 === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      noteGain.gain.value = 0.08 / (index + 1);
      oscillator.connect(noteGain);
      noteGain.connect(filter);
      oscillator.start();
      return oscillator;
    });

    filter.type = "lowpass";
    filter.frequency.value = 920;
    filter.connect(gain);
    gain.connect(context.destination);
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.075, context.currentTime + 0.8);

    audioRef.current = { context, gain, oscillators };
    setIsPlaying(true);
  };

  return (
    <button
      className={`music-toggle ${isPlaying ? "music-toggle--playing" : ""}`}
      type="button"
      onClick={isPlaying ? stopMusic : startMusic}
      aria-label={isPlaying ? "Pause background music" : "Play background music"}
    >
      <span aria-hidden="true">{isPlaying ? "Pause" : "Music"}</span>
    </button>
  );
}
