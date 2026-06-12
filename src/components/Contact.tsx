import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import type { Profile } from '../types';

// ─────────────────────────────────────────────────────────────────────────────
// Web3Forms Access Key — đọc từ file .env
// Tên biến khớp hoàn toàn với key trong .env: VITE_WEB3FORMS_ACCESS_KEY
// File .env đã được thêm vào .gitignore, an toàn khi push lên GitHub.
// ─────────────────────────────────────────────────────────────────────────────
const VITE_WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string;

interface ContactProps {
  profile: Profile;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Vui lòng nhập họ tên của bạn';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Vui lòng nhập địa chỉ email';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email không đúng định dạng (Ví dụ: name@example.com)';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Vui lòng nhập tiêu đề';
    
    if (!formData.message.trim()) {
      tempErrors.message = 'Vui lòng nhập nội dung tin nhắn';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Nội dung tin nhắn cần tối thiểu 10 ký tự';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for that field when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!VITE_WEB3FORMS_ACCESS_KEY || VITE_WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE') {
      console.error('Chưa cấu hình VITE_WEB3FORMS_ACCESS_KEY trong file .env');
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: VITE_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          subject: `[Portfolio] ${formData.subject}`,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitStatus(null), 6000);
      } else {
        console.error('Web3Forms error:', result);
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Network error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Liên hệ</span>
          <h2 className="section-title">Kết Nối Với Tôi</h2>
        </div>

        <div className="grid-2 contact-grid">
          {/* Contact Details */}
          <div className="contact-info-cards">
            <h3 className="contact-info-title">Hãy cùng tạo nên điều kỳ diệu!</h3>
            <p className="contact-info-text">
              Tôi luôn cởi mở để thảo luận về các cơ hội hợp tác phát triển web, các dự án freelance hoặc các vị trí công việc Full-time/Part-time phù hợp. Hãy để lại tin nhắn hoặc kết nối trực tiếp qua các thông tin bên dưới!
            </p>

            <div className="info-cards-list">
              <div className="info-card">
                <div className="info-card-icon">
                  <Mail size={24} />
                </div>
                <div className="info-card-details">
                  <span className="info-card-label">Email trực tiếp</span>
                  <a href={profile.socialLinks.email} className="info-card-value">
                    {profile.socialLinks.email?.replace('mailto:', '')}
                  </a>
                </div>
              </div>

              <div className="info-card">
                <div className="info-card-icon">
                  <MapPin size={24} />
                </div>
                <div className="info-card-details">
                  <span className="info-card-label">Khu vực làm việc</span>
                  <span className="info-card-value">TP. HCM, Việt Nam (On-site/Remote)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Họ và tên</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${errors.name ? 'input-error' : ''}`}
                    placeholder="Nguyễn Văn A"
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Địa chỉ Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="email@example.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Tiêu đề tin nhắn</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`form-input ${errors.subject ? 'input-error' : ''}`}
                  placeholder="Tôi muốn thảo luận về dự án mới..."
                />
                {errors.subject && <span className="error-message">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Nội dung chi tiết</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                  placeholder="Nhập nội dung bạn muốn gửi tới tôi..."
                ></textarea>
                {errors.message && <span className="error-message">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-submit"
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner"></div>
                    <span>Đang gửi tin nhắn...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Gửi tin nhắn</span>
                  </>
                )}
              </button>

              {/* Status Banner */}
              {submitStatus === 'success' && (
                <div className="status-banner banner-success">
                  <CheckCircle2 size={20} />
                  <span>Tin nhắn đã được gửi thành công! Tôi sẽ liên hệ lại với bạn sớm nhất.</span>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="status-banner banner-error">
                  <AlertCircle size={20} />
                  <span>Có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại sau!</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          align-items: start;
        }
        .contact-info-cards {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .contact-info-title {
          font-size: 1.75rem;
          font-weight: 700;
        }
        .contact-info-text {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 1.05rem;
          margin-bottom: 1rem;
        }
        .info-cards-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .info-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          transition: all var(--transition-fast);
        }
        .info-card:hover {
          border-color: var(--accent);
          box-shadow: var(--shadow-sm);
        }
        .info-card-icon {
          color: #ffffff;
          background-color: var(--accent);
          width: 50px;
          height: 50px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .info-card-details {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .info-card-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .info-card-value {
          font-weight: 700;
          color: var(--text-primary);
          font-size: 1.1rem;
        }
        a.info-card-value:hover {
          color: var(--accent);
          text-decoration: underline;
        }

        /* Form Wrapper */
        .contact-form-wrapper {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-md);
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-group-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        .form-input {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          border-radius: var(--radius-md);
          font-family: var(--font-sans);
          transition: all var(--transition-fast);
          width: 100%;
        }
        .form-input:focus {
          outline: none;
          background-color: var(--bg-primary);
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-light);
        }
        .form-textarea {
          resize: vertical;
        }
        .input-error {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }
        .error-message {
          color: #ef4444;
          font-size: 0.8rem;
          font-weight: 500;
        }
        .btn-submit {
          padding: 0.9rem 2rem;
          font-size: 1rem;
          width: 100%;
        }
        .btn-submit:disabled {
          background-color: var(--text-muted);
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
        
        /* Loading Spinner */
        .spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: #ffffff;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Status Banner */
        .status-banner {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.25rem;
          border-radius: var(--radius-md);
          font-size: 0.925rem;
          font-weight: 600;
          margin-top: 0.5rem;
          animation: fadeIn 0.3s ease;
        }
        .banner-success {
          background-color: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.2);
          color: #166534;
        }
        [data-theme="dark"] .banner-success {
          color: #4ade80;
        }
        .banner-error {
          background-color: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #991b1b;
        }
        [data-theme="dark"] .banner-error {
          color: #f87171;
        }

        @media (max-width: 768px) {
          .contact-form-wrapper {
            padding: 1.5rem;
          }
          .form-group-row {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
};
