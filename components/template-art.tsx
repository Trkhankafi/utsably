import { LilyArt, RajanigandhaSprig } from './floral-art';
import type { WeddingTemplate } from '@/lib/templates';

export function TemplateArt({ template, compact = false }: { template: WeddingTemplate; compact?: boolean }) {
  return (
    <div className={`template-art art-${template.style} ${compact ? 'art-compact' : ''}`}>
      <div className="art-glow"/>
      <div className="art-envelope">
        <div className="envelope-flap"/>
        <div className="envelope-seal">U</div>
      </div>
      <div className="art-card">
        <div className="card-ornament top-ornament">✦</div>
        <span className="art-brand">UTSABLY</span>
        <span className="art-overline">WEDDING INVITATION</span>
        <span className="art-script">The Wedding</span>
        <span className="art-names">A CELEBRATION OF LOVE</span>
        <span className="art-rule"/>
        <span className="art-details">TOGETHER WITH THEIR FAMILIES</span>
        <div className="art-bottom-flower"><LilyArt tone={template.style === 'lavender' ? 'lavender' : template.style === 'floral' ? 'blush' : 'white'}/></div>
        <div className="art-card-number">{template.number}</div>
      </div>
      <div className="art-sprig"><RajanigandhaSprig/></div>
      <div className="art-lily"><LilyArt tone={template.style === 'lavender' ? 'lavender' : 'white'}/></div>
      <span className="art-petal petal-one"/><span className="art-petal petal-two"/><span className="art-petal petal-three"/>
    </div>
  );
}
