import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import LazyContactForm from "./LazyContactForm";

export default function ContactSection({ copy }) {
  return (
    <section className="mb-[-120px] w-full bg-[#150406] pb-[168px] pt-12 text-white sm:pb-[176px] sm:pt-14">
      <div className="mycontainer">
        <div className="mb-10 text-center sm:mb-12">
          <h2 className="text-[30px] font-black uppercase leading-tight sm:text-[38px] lg:text-[48px]">
            {copy.title}<span className="text-[#FF6868]">.</span>
          </h2>

          <p className="mt-4 text-[15px] leading-6 text-white/75 sm:text-[18px] sm:leading-7">
            {copy.description}
          </p>
        </div>

        <div className="mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.62fr_1fr]">
          <div className="w-full rounded-[20px] border border-[#555555] bg-[#222222] p-6 sm:p-8">
            <span className="inline-block rounded-full bg-[#AB0404]/20 px-4 py-2 text-[11px] font-bold tracking-[1.5px] text-[#FF6868]">
              {copy.badge}
            </span>

            <h3 className="mt-7 text-[25px] font-bold leading-tight sm:text-[29px]">
              {copy.detailsTitle}
            </h3>

            <p className="mt-3 text-[15px] leading-[25px] text-white/70 sm:text-[16px]">
              {copy.detailsDescription}
            </p>

            <div className="mt-7 divide-y divide-white/20">
              <div className="py-4 first:pt-4">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiMail className="text-[#FF6868]" />
                  {copy.emailLabel}
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  {copy.email}
                </p>
              </div>

              <div className="py-4">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiMapPin className="text-[#FF6868]" />
                  {copy.locationLabel}
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  {copy.location}
                </p>
              </div>

              <div className="py-4 last:pb-0">
                <h4 className="flex items-center gap-2 text-[16px] font-semibold">
                  <FiPhone className="text-[#FF6868]" />
                  {copy.phoneLabel}
                </h4>
                <p className="mt-1 text-[14px] text-white/70">
                  {copy.phone}
                </p>
              </div>
            </div>
          </div>

          <div
            id="contact"
            className="min-w-0 w-full rounded-[20px] border border-[#443639] bg-[#111111] p-6 sm:p-8"
          >
            <LazyContactForm copy={copy.form} />
          </div>
        </div>
      </div>
    </section>
  );
}
