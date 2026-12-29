"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  FiCheck,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
} from "react-icons/fi";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  subject: "",
  phone: "",
  message: "",
};

async function fetchCaptchaChallenge() {
  const response = await fetch("/api/contact-captcha", { cache: "no-store" });
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "CAPTCHA could not be loaded.");
  }

  return { image: result.image, token: result.token };
}

export default function ContactSection() {
  const [form, setForm] = useState(emptyForm);
  const [captcha, setCaptcha] = useState({ image: "", token: "" });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [captchaLoading, setCaptchaLoading] = useState(true);
  const [captchaError, setCaptchaError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true);
    setCaptchaError("");
    setCaptcha({ image: "", token: "" });
    setCaptchaAnswer("");

    try {
      setCaptcha(await fetchCaptchaChallenge());
    } catch (error) {
      setCaptchaError(
        error instanceof Error
          ? error.message
          : "CAPTCHA could not be loaded. Please try again.",
      );
    } finally {
      setCaptchaLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    fetchCaptchaChallenge()
      .then((result) => {
        if (active) setCaptcha(result);
      })
      .catch((error) => {
        if (active) {
          setCaptchaError(
            error instanceof Error
              ? error.message
              : "CAPTCHA could not be loaded. Please try again.",
          );
        }
      })
      .finally(() => {
        if (active) setCaptchaLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const allFieldsFilled = Object.values(form).every(
    (value) => value.trim().length > 0,
  );
  const canSubmit =
    allFieldsFilled &&
    /^[A-Za-z0-9]{6}$/.test(captchaAnswer) &&
    Boolean(captcha.token) &&
    !captchaLoading &&
    !isSubmitting;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!canSubmit) return;

    setIsSubmitting(true);
    setNotice(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          captchaAnswer,
          captchaToken: captcha.token,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.code === "CAPTCHA_INVALID") {
          void loadCaptcha();
        }
        throw new Error(result.message || "Your message could not be sent.");
      }

      setNotice({ type: "success", message: result.message });
    } catch (error) {
      setNotice({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Your message could not be sent. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mb-[-120px] w-full bg-[#150406] pb-[168px] pt-12 text-white sm:pb-[176px] sm:pt-14">
      <div className="mycontainer">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-[30px] font-black uppercase leading-tight sm:text-[38px] lg:text-[48px]">
            Contact Us<span className="text-[#FF6868]">.</span>
          </h2>

          <p className="mt-4 text-[15px] leading-6 text-white/75 sm:text-[18px] sm:leading-7">
            Get help with LiftPlan, share feedback, or ask about partnerships.
          </p>
        </div>

        <div className="mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.62fr_1fr]">
          <div className="w-full rounded-[20px] border border-[#555555] bg-[#222222] p-6 sm:p-8">
            <span className="inline-block rounded-full bg-[#AB0404]/20 px-4 py-2 text-[11px] font-bold tracking-[1.5px] text-[#FF6868]">
              LIFTPLAN SUPPORT
            </span>

            <h3 className="mt-7 text-[25px] font-bold leading-tight sm:text-[29px]">
              What can we help with?
            </h3>

            <p className="mt-3 text-[15px] leading-[25px] text-white/70 sm:text-[16px]">
              Add a few details so the team can understand your request.
            </p>

            <div className="mt-7 divide-y divide-white/20">
              <div className="py-4 first:pt-4">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiMail className="text-[#FF6868]" />
                  Email Address
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  hello@devsrank.com
                </p>
              </div>

              <div className="py-4">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiMapPin className="text-[#FF6868]" />
                  Location
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  Faisalabad, Pakistan
                </p>
              </div>

              <div className="py-4 last:pb-0">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiPhone className="text-[#FF6868]" />
                  Phone Number
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  +92 (300) 1234 968
                </p>
              </div>
            </div>
          </div>

          <div
            id="contact"
            className="w-full rounded-[20px] border border-[#443639] bg-[#111111] p-6 sm:p-8"
          >
            {notice?.type === "success" ? (
              <div
                className="flex min-h-[420px] flex-col items-center justify-center px-2 py-10 text-center sm:min-h-[500px] sm:px-8"
                role="status"
                aria-live="polite"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 shadow-[0_0_32px_rgba(52,211,153,0.12)]">
                  <FiCheck aria-hidden="true" className="h-8 w-8" />
                </span>
                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  Submission received
                </p>
                <h3 className="mt-3 text-[26px] font-black sm:text-[32px]">
                  Message sent<span className="text-[#FF6868]">.</span>
                </h3>
                <p className="mt-4 max-w-[420px] text-[15px] leading-7 text-white/70 sm:text-[16px]">
                  {notice.message} Thank you for contacting LiftPlan.
                </p>
              </div>
            ) : (
              <>
                <h3 className="mb-5 text-[23px] font-bold sm:text-[25px]">
                  Send us a message
                </h3>

                <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-first-name"
                    className="mb-2 block text-[14px] font-semibold"
                  >
                    First name
                  </label>
                  <input
                    id="contact-first-name"
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="given-name"
                    maxLength={80}
                    required
                    className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-last-name"
                    className="mb-2 block text-[14px] font-semibold"
                  >
                    Last name
                  </label>
                  <input
                    id="contact-last-name"
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Enter your last name"
                    autoComplete="family-name"
                    maxLength={80}
                    required
                    className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-[14px] font-semibold"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-[14px] font-semibold"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Enter your subject..."
                    maxLength={150}
                    required
                    className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-[14px] font-semibold"
                  >
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="000000000"
                    autoComplete="tel"
                    maxLength={40}
                    required
                    className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-[14px] font-semibold"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help"
                  maxLength={3000}
                  required
                  className="w-full resize-none rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 py-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                />
              </div>

              <div>
                <span className="mb-2 block text-[14px] font-semibold">
                  Security check
                </span>
                <div className="grid gap-3 sm:grid-cols-[220px_minmax(0,1fr)_49px] sm:items-end">
                  {captcha.image ? (
                    <Image
                      src={captcha.image}
                      alt="CAPTCHA code"
                      width={220}
                      height={72}
                      unoptimized
                      className="h-[72px] w-[220px] max-w-full rounded-[10px] border border-white/20 bg-white"
                    />
                  ) : (
                    <div className="flex h-[72px] w-[220px] max-w-full items-center justify-center rounded-[10px] border border-white/20 bg-[#0D0D0D] text-sm text-white/70">
                      {captchaLoading ? "Loading code..." : "Code unavailable"}
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="contact-captcha"
                      className="mb-2 mt-4 block text-[14px] font-semibold sm:mt-0"
                    >
                      Enter the 6 characters shown above
                    </label>
                    <input
                      id="contact-captcha"
                      type="text"
                      name="captchaAnswer"
                      value={captchaAnswer}
                      onChange={(event) =>
                        setCaptchaAnswer(
                          event.target.value
                            .replace(/[^A-Za-z0-9]/g, "")
                            .slice(0, 6),
                        )
                      }
                      placeholder="Example: aB3xY7"
                      autoComplete="off"
                      maxLength={6}
                      pattern="[A-Za-z0-9]{6}"
                      required
                      className="h-[49px] w-full rounded-[11px] border border-white/25 bg-[#0D0D0D] px-4 text-[14px] text-white outline-none transition placeholder:text-white/55 focus:border-[#AB0404]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNotice(null);
                      void loadCaptcha();
                    }}
                    disabled={captchaLoading || isSubmitting}
                    aria-label="Refresh CAPTCHA code"
                    title="Refresh CAPTCHA code"
                    className="group inline-flex h-[49px] w-fit items-center justify-center gap-2 rounded-[11px] border border-[#AB0404]/60 bg-[#AB0404]/10 px-4 text-sm font-semibold text-[#FF8A8A] transition duration-200 hover:border-[#FF6868] hover:bg-[#AB0404]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6868] disabled:cursor-not-allowed disabled:opacity-50 sm:w-[49px] sm:px-0"
                  >
                    <FiRefreshCw
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180"
                    />
                    <span className="sm:sr-only">New code</span>
                  </button>
                </div>
                {captchaError && (
                  <p className="mt-2 text-sm text-[#FF8A8A]" role="alert">
                    {captchaError}
                  </p>
                )}
              </div>

              {notice && (
                <p
                  className={
                    notice.type === "success"
                      ? "text-sm text-green-300"
                      : "text-sm text-[#FF8A8A]"
                  }
                  role={notice.type === "success" ? "status" : "alert"}
                >
                  {notice.message}
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="inline-flex h-[49px] items-center justify-center rounded-full bg-[#AB0404] px-7 text-[14px] font-bold uppercase transition-colors duration-300 hover:bg-[#D20A0A] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
