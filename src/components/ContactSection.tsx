import { useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, Info, Send } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [backendNoticeVisible, setBackendNoticeVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = 'Iltimos, ismingizni kiriting.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'Ism kamida 2 ta belgidan iborat bo‘lishi kerak.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Iltimos, email manzilingizni kiriting.';
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Email manzili noto‘g‘ri formatda kiritilgan.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Iltimos, murojaat mavzusini kiriting.';
    } else if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Mavzu kamida 3 ta belgidan iborat bo‘lishi kerak.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Iltimos, xabaringiz matnini kiriting.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Xabar matni kamida 10 ta belgidan iborat bo‘lishi kerak.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (backendNoticeVisible) {
      setBackendNoticeVisible(false);
    }
    if (copied) {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setBackendNoticeVisible(false);
      return;
    }

    // Do NOT pretend the message was sent since no backend or email service is connected.
    setBackendNoticeVisible(true);
  };

  const handleCopyMessage = async () => {
    const formatted = `Ism: ${values.name.trim()}\nEmail: ${values.email.trim()}\nMavzu: ${values.subject.trim()}\nXabar:\n${values.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="boglanish" className="relative z-10 py-24 sm:py-32 border-t border-[#292929]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5 gsap-reveal">
            <p className="text-xs font-mono-num uppercase tracking-[0.2em] text-[#A0A0A0] mb-4">
              04 · Aloqa
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white text-balance mb-6">
              Men bilan bog‘laning
            </h2>
            <p className="text-base text-[#A0A0A0] leading-relaxed mb-8">
              Yangi veb-loyiha, hamkorlik yoki texnik masalalar bo‘yicha fikr almashish uchun
              quyidagi shakl maydonlarini to‘ldiring.
            </p>

            <div className="space-y-4 pt-6 border-t border-[#292929] text-sm">
              <div className="flex items-start gap-3 text-[#A0A0A0]">
                <Info className="w-4 h-4 text-white shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  Eslatma: Shakl barcha maydonlarni tekshiradi, biroq avtomatik xabar yuborish
                  uchun server (backend) yoki email xizmati ulanishi talab etiladi.
                </p>
              </div>
            </div>
          </div>

          {/* Right form column */}
          <div className="lg:col-span-7 gsap-reveal">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#111111] border border-[#292929] rounded-xl p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Ismingiz
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Masalan, Jasur Aliyev"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full px-4 py-3 text-sm bg-[#050505] text-white placeholder-[#606060] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                      errors.name ? 'border-white' : 'border-[#292929] hover:border-[#454545]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-white"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Email manzilingiz
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="sizning@email.uz"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full px-4 py-3 text-sm bg-[#050505] text-white placeholder-[#606060] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                      errors.email ? 'border-white' : 'border-[#292929] hover:border-[#454545]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-white"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Mavzu
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Loyiha yoki hamkorlik mavzusi"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full px-4 py-3 text-sm bg-[#050505] text-white placeholder-[#606060] rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-white ${
                    errors.subject ? 'border-white' : 'border-[#292929] hover:border-[#454545]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-white"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Xabaringiz
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Loyiha tafsilotlari yoki savolingizni yozing..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full px-4 py-3 text-sm bg-[#050505] text-white placeholder-[#606060] rounded-lg border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-white ${
                    errors.message ? 'border-white' : 'border-[#292929] hover:border-[#454545]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs text-white"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {backendNoticeVisible && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-5 rounded-lg bg-[#050505] border border-[#4a4a4a] space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-white shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-white">
                        Xabar yuborilmadi — backend integratsiyasi talab etiladi
                      </p>
                      <p className="text-sm text-[#A0A0A0] leading-relaxed">
                        Barcha shakl maydonlari to‘g‘ri tekshirildi. Biroq ushbu veb-saytga
                        hozircha backend server yoki email xizmati (SMTP, EmailJS yoki API)
                        ulanmaganligi sababli xabar avtomatik tarzda jo‘natilmadi.
                      </p>
                    </div>
                  </div>
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#181818] hover:bg-[#222222] text-white border border-[#292929] rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Xabar nusxalandi</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Xabar matnini nusxalash</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold bg-white text-[#050505] rounded-lg hover:bg-[#e5e5e5] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
                >
                  <span>Xabar yuborish</span>
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
