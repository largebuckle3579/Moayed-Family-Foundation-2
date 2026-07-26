import type { Metadata } from "next";
import grants from "@/data/grants.json";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Language Access",
  description:
    "Read essential Moayed Family Foundation individual assistance information in English, Azerbaijani, Persian, and Russian."
};

const translations = [
  {
    code: "az",
    language: "Azərbaycanca",
    title: "Fərdi yardım üçün müraciət",
    body: "Moayed Ailə Fondu qaçqınlara, immiqrantlara və onların yaxın ailə üzvlərinə fərdi yardım üçün müraciət etmək imkanı verir. Bu proqram təşkilatlar, şirkətlər və bizneslər üçün deyil.",
    details:
      "Ərizədə vəziyyətinizi, tələb etdiyiniz məbləği, vəsaitdən necə istifadə edəcəyinizi və ehtiyacınızın vaxt çərçivəsini aydın şəkildə izah edin. Ərizə təqdim etmək maliyyələşməyə zəmanət vermir.",
    apply: "Müraciətə başla",
    contact: "Dil dəstəyi üçün əlaqə saxlayın",
    dir: "ltr" as const
  },
  {
    code: "fa",
    language: "فارسی",
    title: "درخواست کمک فردی",
    body: "بنیاد خانواده موید به پناهندگان، مهاجران و اعضای نزدیک خانواده آنان امکان می‌دهد برای کمک فردی درخواست دهند. این برنامه برای سازمان‌ها، شرکت‌ها یا کسب‌وکارها نیست.",
    details:
      "در درخواست خود، شرایطتان، مبلغ مورد نیاز، نحوه استفاده از کمک مالی و زمان‌بندی نیازتان را به‌روشنی توضیح دهید. ارسال درخواست تضمینی برای دریافت کمک مالی نیست.",
    apply: "شروع درخواست",
    contact: "درخواست کمک زبانی",
    dir: "rtl" as const
  },
  {
    code: "ru",
    language: "Русский",
    title: "Заявка на индивидуальную помощь",
    body: "Семейный фонд Моайед принимает заявки на индивидуальную помощь от беженцев, иммигрантов и ближайших членов их семей. Программа не предназначена для организаций, компаний или предприятий.",
    details:
      "В заявке ясно опишите свои обстоятельства, необходимую сумму, предполагаемое использование средств и сроки вашей потребности. Подача заявки не гарантирует финансирование.",
    apply: "Начать заявку",
    contact: "Запросить языковую помощь",
    dir: "ltr" as const
  }
];

export default function LanguagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Language access"
        title="Essential information in more languages."
        intro="The summaries below explain who may apply and what to include. The official application currently opens in English; applicants may contact the Foundation if language assistance is needed."
      />

      <section className="content-section content-section-white">
        <div className="section-shell language-intro">
          <div>
            <p className="section-label">English</p>
            <h2>Individual assistance application</h2>
          </div>
          <div>
            <p>
              The Foundation accepts applications from individual refugees,
              immigrants, and their immediate family members—not organizations,
              companies, or businesses.
            </p>
            <p>
              Explain your circumstances, requested amount, intended use of
              funds, and timeframe. Applying does not guarantee funding.
            </p>
            <a
              className="button button-primary"
              href={grants.applicationUrl}
              target="_blank"
              rel="noreferrer"
            >
              Start application
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-shell language-grid">
          {translations.map((translation) => (
            <article
              className="language-card"
              key={translation.code}
              lang={translation.code}
              dir={translation.dir}
            >
              <span className="mini-label">{translation.language}</span>
              <h2>{translation.title}</h2>
              <p>{translation.body}</p>
              <p>{translation.details}</p>
              <div className="language-actions">
                <a
                  className="button button-primary"
                  href={grants.applicationUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {translation.apply}
                </a>
                <a
                  className="text-link"
                  href={`mailto:infomoayedfamilyfoundation@gmail.com?subject=${encodeURIComponent(
                    `Language assistance - ${translation.language}`
                  )}`}
                >
                  {translation.contact}
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section content-section-white">
        <div className="section-shell note-card">
          <div>
            <p className="section-label section-label-light">Interpretation note</p>
            <h2>Ask when something is unclear.</h2>
          </div>
          <div>
            <p>
              These translations are plain-language summaries of the
              individual assistance program. The English application and
              published eligibility terms remain the official program
              materials.
            </p>
            <p>
              Applicants may email the Foundation to request help understanding
              application questions before submitting.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
