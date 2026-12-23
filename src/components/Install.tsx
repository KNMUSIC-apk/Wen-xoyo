import { INSTALL_STEPS } from '../data/content';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

export function Install() {
  return (
    <section id="huong-dan" className="section section-alt" aria-labelledby="huong-dan-title">
      <div className="container">
        <SectionHead id="huong-dan-title" eyebrow="HƯỚNG DẪN" title="Cài đặt trong 3 bước" />

        <ol className="steps">
          {INSTALL_STEPS.map((step, i) => (
            <li key={step.title} className="step-item">
              <Reveal delay={i * 70} className="step-wrap">
                <div className="card step">
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <p className="install-note">
          Không cần tắt các cơ chế bảo vệ của thiết bị. Nếu Android cảnh báo khi cài, hãy kiểm tra lại nguồn tải trước khi tiếp tục.
        </p>
      </div>
    </section>
  );
}
