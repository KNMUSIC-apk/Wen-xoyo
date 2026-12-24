import { FEATURES } from '../data/content';
import { SectionHead } from './SectionHead';

export function Features() {
  return (
    <section id="tinh-nang" className="section" aria-labelledby="tinh-nang-title">
      <div className="container">
        <SectionHead
          id="tinh-nang-title"
          title="Những gì XOYO Launcher làm được"
          lead="Mỗi mục bên dưới được đối chiếu với README và mã nguồn của dự án. Đây là mô tả chức năng, không phải cam kết về hiệu năng."
        />

        <ul className="feature-list">
          {FEATURES.map((feature) => (
            <li key={feature.id} className={`feature feature-${feature.size}`}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
