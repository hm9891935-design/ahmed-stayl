import { useState } from 'react';
import { userPortfolioItems } from '../../Data/SnapxData';
import './Users.css';

const Users = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="snapx-users-page">
      {/* قسم معرض أعمال المصور */}
      <section className="user-portfolio-section">
        <div className="snapx-container">
          <div className="user-portfolio-grid">
            {userPortfolioItems.map((item) => (
              <div className="portfolio-card" key={item.id}>
                <img src={item.image} alt={item.title} />
              </div>
            ))}
          </div>

          <div className="portfolio-bottom-action">
            <button
              type="button"
              className="snapx-primary-btn"
              onClick={() => {
                const contactEl = document.getElementById('user-contact-form');
                contactEl?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              تواصل مع المصور الآن
            </button>
          </div>
        </div>
      </section>

      {/* قسم التواصل ونموذج الرسالة */}
      <section id="user-contact-form" className="user-contact-section">
        <div className="snapx-container">
          <div className="contact-heading-box">
            <span className="section-subtitle">تواصل معنا</span>
            <h2 className="section-title">
              المصور الآن للتواصل مع لا تخجل
            </h2>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-icon-circle">📞</div>
              <h4>أرقام الهاتف</h4>
              <p>010-020-0340</p>
              <p>090-080-0760</p>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-circle">✉️</div>
              <h4>عناوين البريد الإلكتروني</h4>
              <p>info@company.com</p>
              <p>contact@snapx.co</p>
            </div>

            <div className="contact-info-card">
              <div className="contact-icon-circle">📍</div>
              <h4>موقع المكتب</h4>
              <p>155 شارع السلطان حسين، الإسكندرية</p>
              <p>الدور الرابع، مبنى الفنون</p>
            </div>
          </div>

          <form className="contact-form-box" onSubmit={handleSubmit}>
            <div className="form-row-2">
              <input
                type="text"
                name="name"
                placeholder="الاسم..."
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="رقم الهاتف..."
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row-2">
              <input
                type="email"
                name="email"
                placeholder="البريد الإلكتروني..."
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="الموضوع..."
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              name="message"
              rows="5"
              placeholder="رسالتك..."
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit" className="contact-submit-btn">
              إرسال الرسالة الآن
            </button>

            {submitted && (
              <p className="contact-success-msg">
                تم استلام رسالتك بنجاح، سنتواصل معك في أقرب وقت.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default Users;