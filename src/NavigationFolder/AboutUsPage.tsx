// HomePage.jsx
import "./AboutUsPage.css";

// import { Fragment } from "react";

function AboutUsPage() {
  return (
    <>
      <div className="AboutUsPage">
        <div className="col-lg-6 col-md-6 col-sm-6 mx-auto">
          <h1 className="fw-light">Swoyachovskiy</h1>
          <p className="lead text-muted">
            Swoyachovskiy — український бренд із Харкова, що створює стильний
            стрітвир із унікальним дизайном та характером. Ми пропонуємо
            оригінальний одяг із акцентом на якість, естетику та
            індивідуальність. 🌍 Доставка по всьому світу.
          </p>

          <div className="btn-area">
            
            <a
              href="https://www.instagram.com/swoyachovskiy/"
              target="_blank"
              className="btn btn-primary"
            >
              Instagram
            </a>
            <a
              href="https://t.me/SWOYACHOVSKIY"
              target="_blank"
              className="btn btn-secondary"
            >
              Telegram
            </a>
            <a
              href="https://www.tiktok.com/@swoyachovskiyy"
              target="_blank"
              className="btn btn-secondary"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </>
    // Убран лишний div
  );
}

export default AboutUsPage;
