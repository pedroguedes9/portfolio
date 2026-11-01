import type { Language } from "../../App"
import type { WindowState } from "../Desktop/DesktopWorkspace"
import { AboutMe } from "./AboutMe"
import { Contact } from "./Contact"
import { Journey } from "./Journey.tsx"
import type { LayoutMode } from "./LayoutMode"
import { ProjectsContent } from "./Projects/ProjectsContent"
import Services from "./Services.tsx"
import { Skills } from "./Skills"

type RenderAppContentProps = {
    windowState?: WindowState
    currentLanguage: Language
    layoutMode: LayoutMode
    activeApp?: string | null
}

export const RenderAppContent = ({windowState, currentLanguage, layoutMode, activeApp}:RenderAppContentProps) => {
    switch (windowState?.id || activeApp) {
        case "about":
            return <AboutMe currentLanguage={currentLanguage} layoutMode={layoutMode}/> 
        case "journey":
            return <Journey currentLanguage={currentLanguage} layoutMode={layoutMode} />
        case "skills":
            return <Skills currentLanguage={currentLanguage} layoutMode={layoutMode}/>
        case "projects":
            return <ProjectsContent currentLanguage={currentLanguage} layoutMode={layoutMode}/>
        case "contact":
            return <Contact currentLanguage={currentLanguage} layoutMode={layoutMode}/>
        case "services":
            return <Services currentLanguage={currentLanguage} layoutMode={layoutMode} />
        default:
            return null;
    }
}