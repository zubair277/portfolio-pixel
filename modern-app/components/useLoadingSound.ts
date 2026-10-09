"use client";
import { useEffect } from "react";
/** Local square-wave tape sound; frequencies and cadence match the reference. */
export function useLoadingSound(loading: boolean) {
  useEffect(() => {
    if (!loading || !window.AudioContext) return;
    const context = new AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0.025;
    gain.connect(context.destination);
    const oscillator = context.createOscillator();
    oscillator.type = "square";
    oscillator.frequency.value = 1100;
    oscillator.connect(gain);
    oscillator.start();
    void context.resume().catch(() => {});
    const schedule = () => {
      for (let i = 0; i < 14; i++) {
        oscillator.frequency.setValueAtTime(
          Math.random() < 0.5 ? 760 : 2050,
          context.currentTime + i * 0.018,
        );
      }
    };
    schedule();
    const timer = setInterval(schedule, 230);
    return () => {
      clearInterval(timer);
      gain.gain.linearRampToValueAtTime(0, context.currentTime + 0.005);
      oscillator.stop(context.currentTime + 0.01);
      oscillator.onended = () => void context.close();
    };
  }, [loading]);
}
