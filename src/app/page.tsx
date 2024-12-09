/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import ProfileView from "@/components/layout/main/ProfileView";
import TrekTwIntroView from "@/components/layout/main/TrekTwIntroView";
import { useEffect, useState } from "react";

export default function Home() {
  const [index, setIndex] = useState(0); //section
  const [isScrollable, setIsScrollable] = useState(true);
  const sections = ['profile', 'TrekTwIntro','profiles'];

  useEffect(() => {
    const scrollToSection = (targetIndex: number) => {
      if (!isScrollable)
        return;
      
      const targetElement = document.getElementById(sections[targetIndex]);
      targetElement?.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
      
      setIsScrollable(false);
      setIndex(targetIndex);
    }

    const handleScrollEvent = () => {
      const sectionElement = document.getElementById(sections[index]);
      const sectionTop = sectionElement?.getBoundingClientRect().top ?? 0;

      if (sectionTop === 0)
        setIsScrollable(true);

      if (sectionTop < -100) {
        if (index === sections.length - 1)
          return;
        scrollToSection(index + 1);
      }
      else if (sectionTop > 100) {
        if (index === 0)
          return;
        scrollToSection(index - 1);
      }
    }

    window.addEventListener("scroll", handleScrollEvent);
    return () => {
      window.removeEventListener("scroll", handleScrollEvent);
    };
  }, [isScrollable])

  return (
    <main>
      <section id="profile"><ProfileView /></section>
      <section id="TrekTwIntro"><TrekTwIntroView /></section>
      <section id="profiles"><ProfileView /></section>
    </main>
  );
}