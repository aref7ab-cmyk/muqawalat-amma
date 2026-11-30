'use client';

import { useState } from 'react';
import { handleWhatsAppClick, handlePhoneClick } from '@/lib/analytics';

const WA_HREF = 'https://wa.me/966552219925';
const TEL_HREF = 'tel:0552219925';

const faqs = [
  {
    q: 'ما هي الخدمات التي تقدمها فخر الخليج للمقاولات العامة؟',
    a: 'نتخصص في ست خدمات رئيسية: المظلات، السواتر، الهناجر والمستودعات، الهياكل الحديدية، البرجولات، والترميم والصيانة الشاملة. نحرص في كل خدمة على تقديم حل هندسي متكامل يتناسب مع متطلبات مشروعكم.',
  },
  {
    q: 'كيف يمكنني التواصل للحصول على عرض سعر؟',
    a: 'يمكنك التواصل معنا عبر الاتصال المباشر على 0552219925 أو عبر واتساب على نفس الرقم، وسنرد عليك في أقرب وقت ممكن لمناقشة تفاصيل مشروعك.',
  },
  {
    q: 'هل تعملون على مشاريع خارج مدينة الدمام؟',
    a: 'مقرنا الرئيسي في الدمام. للاستفسار عن مشاريع في مناطق أخرى، يرجى التواصل معنا مباشرةً لمناقشة التفاصيل.',
  },
  {
    q: 'ما هي مدة تنفيذ المشاريع عادةً؟',
    a: 'تختلف مدة التنفيذ من مشروع لآخر حسب حجمه وطبيعته. نحرص على وضع جدول زمني واضح مع العميل قبل بدء أي مشروع، والالتزام به قدر الإمكان.',
  },
  {
    q: 'هل تقدمون استشارة قبل البدء في المشروع؟',
    a: 'نعم، نسعد بالتحدث معك لفهم متطلبات مشروعك ومناقشة الخيارات المتاحة قبل اتخاذ أي قرار. التواصل المسبق يساعدنا في تقديم أنسب الحلول.',
  },
  {
    q: 'ما هي المواد المستخدمة في أعمالكم؟',
    a: 'نعتمد مواد تتناسب مع طبيعة كل مشروع ومتطلباته، مع مراعاة معايير الجودة والمتانة. يمكن مناقشة تفاصيل المواد بحسب نوع المشروع.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      style={{
        padding: '6rem 0',
        background: 'linear-gradient(180deg, var(--color-dark-2) 0%, var(--color-dark) 100%)',
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Left/Right - Info */}
          <div style={{ position: 'sticky', top: '7rem' }}>
            <p className="section-label">الأسئلة الشائعة</p>
            <div className="gold-line" />
            <h2 className="section-title">
              أسئلة <span>شائعة</span>
            </h2>
            <p style={{ color: '#8fa68f', lineHeight: 1.9, fontSize: '1rem', marginBottom: '2rem' }}>
              إجابات على أكثر الأسئلة شيوعاً. إذا لم تجد ما تبحث عنه، لا تتردد في التواصل معنا مباشرةً.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                id="faq-call-btn"
                className="btn-primary"
                onClick={() => handlePhoneClick(TEL_HREF)}
                style={{ textAlign: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none', width: '100%' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                اتصل بنا مباشرةً
              </button>
              <button
                id="faq-whatsapp-btn"
                className="btn-whatsapp"
                onClick={() => handleWhatsAppClick(WA_HREF)}
                style={{ textAlign: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none', width: '100%' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                تواصل واتساب
              </button>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: openIndex === i
                    ? 'linear-gradient(135deg, rgba(27,67,50,0.3), rgba(201,168,76,0.05))'
                    : 'rgba(255,255,255,0.03)',
                  border: openIndex === i
                    ? '1px solid rgba(201,168,76,0.3)'
                    : '1px solid rgba(255,255,255,0.07)',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                }}
              >
                <button
                  id={`faq-btn-${i}`}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    gap: '1rem',
                    textAlign: 'right',
                  }}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: openIndex === i ? 'var(--color-gold)' : 'var(--color-white)',
                    lineHeight: 1.5,
                    fontFamily: 'var(--font-cairo)',
                    transition: 'color 0.2s',
                    textAlign: 'right',
                  }}>
                    {faq.q}
                  </span>
                  <span style={{
                    color: 'var(--color-gold)',
                    fontSize: '1.4rem',
                    flexShrink: 0,
                    transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '28px',
                    height: '28px',
                    background: openIndex === i ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.05)',
                    borderRadius: '50%',
                  }}>
                    +
                  </span>
                </button>
                {openIndex === i && (
                  <div
                    id={`faq-panel-${i}`}
                    style={{
                      padding: '0 1.5rem 1.5rem',
                      color: '#8fa68f',
                      lineHeight: 1.9,
                      fontSize: '0.97rem',
                    }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
