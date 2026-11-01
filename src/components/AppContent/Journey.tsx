import { BookOpen, Briefcase, GraduationCap, Trophy } from "lucide-react";
import type { Language } from "../../App";
import { journey, type JourneyItem } from "../../data/journey";
import type { LayoutMode } from "./LayoutMode";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { GalleryModal } from "./Projects/GalleryModal";

type JourneyProps = {
  currentLanguage: Language;
  layoutMode: LayoutMode;
};

const typeIcons: Record<JourneyItem["type"], React.ElementType> = {
  education: GraduationCap,
  course: BookOpen,
  experience: Briefcase,
  achievement: Trophy,
};

const typeLabels: Record<JourneyItem["type"], Record<Language, string>> = {
  education: { pt: "Formação", en: "Education" },
  course: { pt: "Curso", en: "Course" },
  experience: { pt: "Experiência", en: "Experience" },
  achievement: { pt: "Conquista", en: "Achievement" },
};

export const Journey = ({ currentLanguage, layoutMode }: JourneyProps) => {
  const isMobile = layoutMode === "mobile";
  const [selectedItem, setSelectedItem] = useState<JourneyItem | null>(null) 
  return (
    <>
        <ol className="flex flex-col py-5 px-2">
        {journey.map((item, index) => {
            const Icon = typeIcons[item.type];
            const isLast = index === journey.length - 1;
            return (
                <li className={`flex ${isMobile ? "gap-3" : "gap-4"}`} key={item.id}>
                    {!isMobile && (
                        <span className="w-24 shrink-0 pt-2 text-right text-xs font-medium text-violet-200/80" lang={currentLanguage}>
                            {item.period[currentLanguage]}
                        </span>
                    )}
                    <div className="flex flex-col items-center shrink-0">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-violet-500/15 border border-violet-300/40 text-violet-200">
                            <Icon size={15}/>
                        </div>
                        {!isLast && <div className="w-0.5 flex-1 bg-violet-300/30"></div>}
                    </div>
                    <div className={`flex-1 min-w-0 ${isLast ? "" : "pb-6"}`}>
                        <article className={`
                            flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5
                            backdrop-blur-xs hover:bg-white/[0.07] hover:border-violet-300/25 transition-all duration-300
                            ${isMobile ? "p-4" : "p-5"}
                        `}>
                        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                            <span
                            className="text-[11px] font-medium uppercase tracking-wide text-violet-300/80"
                            lang={currentLanguage}
                            >
                            {typeLabels[item.type][currentLanguage]}
                            </span>
                            {isMobile && (
                                <span className="text-xs text-white/50" lang={currentLanguage}>
                                    {item.period[currentLanguage]}
                                </span>
                            )}
                        </div>
                        <h3
                            className="text-base font-semibold text-white/90"
                            lang={currentLanguage}
                        >
                            {item.title[currentLanguage]}
                        </h3>
                        <p className="text-sm text-violet-200/80">{item.organization}</p>
                        <p className="text-sm leading-relaxed text-white/60">
                            {item.description[currentLanguage]}
                        </p>
                        {item.url && (
                            <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-fit mt-1 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors"
                            lang={currentLanguage}
                            >
                            {currentLanguage === "pt" ? "Ver mais" : "View More"}
                            </a>
                        )}
                        {item?.images && 
                                <button
                                type="button"
                                onClick={() => setSelectedItem(item)}
                                className="mt-2 w-fit overflow-hidden rounded-xl border border-white/10 hover:border-violet-300/40 transition-all duration-300 cursor-pointer">
                                    <img
                                    src={item.images[0].image}
                                    alt={item.images[0][currentLanguage]}
                                    loading="lazy"
                                    className="h-24 w-40 object-cover"/>
                                </button>
                            }
                        </article>
                    </div>
                </li>
            );
        })}
        </ol>
        <AnimatePresence>
            {selectedItem?.images &&
                <GalleryModal project={{title: selectedItem.title, images: selectedItem.images}} onClose={() => setSelectedItem(null)} currentLanguage={currentLanguage} layoutMode={layoutMode}/>
            }
        </AnimatePresence>
    </>
  );
};
