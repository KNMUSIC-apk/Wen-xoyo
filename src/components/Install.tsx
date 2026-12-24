import { INSTALL_STEPS } from '../data/content';
import { SectionHead } from './SectionHead';

export function Install() {
  return (
    <section id="huong-dan" className="section" aria-labelledby="huong-dan-title">
      <div className="container">
        <SectionHead id="huong-dan-title" title="Cài đặt trong 3 bước" />

        <ol className="steps">
          {INSTALL_STEPS.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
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
