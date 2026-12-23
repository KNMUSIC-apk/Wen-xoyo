import { Cpu, Gamepad2, Layers, Package, SlidersHorizontal, UserRound, Video, type LucideIcon } from 'lucide-react';
import { FEATURES, type FeatureId } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

const ICONS: Record<FeatureId, LucideIcon> = {
  java: Gamepad2,
  versions: Layers,
  renderer: Cpu,
  controls: SlidersHorizontal,
  mods: Package,
  skin: UserRound,
  tools: Video,
};

// Ô minh họa trang trí cho thẻ lớn. Không phải ảnh chụp, nên có ghi chú "Hình minh họa".
const VOXELS = [
  '#69eac2', '#16202c', '#9585ff', '#16202c',
  '#16202c', '#69eac2', '#16202c', '#1d2a38',
  '#9585ff', '#16202c', '#69eac2', '#16202c',
  '#16202c', '#1d2a38', '#16202c', '#69eac2',
];

export function Features() {
  return (
    <section id="tinh-nang" className="section" aria-labelledby="tinh-nang-title">
      <div className="container">
        <SectionHead
          id="tinh-nang-title"
          eyebrow="TÍNH NĂNG"
          title="Những gì XOYO Launcher làm được"
          lead="Mỗi mục bên dưới được đối chiếu với README và mã nguồn của dự án. Đây là mô tả chức năng, không phải cam kết về hiệu năng."
        />

        <div className="bento">
          {FEATURES.map((feature, i) => {
            const Icon = ICONS[feature.id];
            return (
              <Reveal key={feature.id} className={`bento-item size-${feature.size}`} delay={i * 70}>
                <article className="card bento-card">
                  <div className="card-icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                  {feature.size === 'lg' && (
                    <div className="illus" aria-hidden="true">
                      <div className="voxel">
                        {VOXELS.map((color, idx) => (
                          <span key={idx} style={{ background: color }} />
                        ))}
                      </div>
                      <p className="illus-note">Hình minh họa</p>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
