import React, { useRef, useState } from 'react';
import { Masthead } from './components/layout/Masthead';
import { HeroDossier } from './components/sections/HeroDossier';
import { DarkImpactBeat } from './components/sections/DarkImpactBeat';
import { WorksArchive } from './components/sections/WorksArchive';
import { ToolsLoop } from './components/sections/ToolsLoop';
import { CapabilitiesDesk } from './components/sections/CapabilitiesDesk';
import { ContactContract } from './components/sections/ContactContract';
import { EvidenceSheetModal } from './components/editorial/EvidenceSheetModal';
import { useEditorialMotion } from './hooks/useEditorialMotion';

export default function App() {
  const rootRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEditorialMotion(rootRef);

  return (
    <div ref={rootRef} className="surface-paper-clean relative min-h-screen text-[#171615]">
      {/* Whisper-quiet 8fps archival paper grain */}
      <div className="paper-boil-layer" aria-hidden="true" />

      {/* Minimal Top Bar + Floating Bottom Pill Navigation */}
      <Masthead />

      {/* Clean Editorial Flow: Hero -> About -> Perspective -> Projects -> Tools LogoLoop */}
      <main>
        <HeroDossier />
        <CapabilitiesDesk />
        <DarkImpactBeat />
        <WorksArchive onSelectProject={setSelectedProject} />
        <ToolsLoop />
      </main>

      {/* Bold Dark Vox Editorial Contact Footer */}
      <ContactContract />

      {/* Clean Case Study Modal */}
      <EvidenceSheetModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
