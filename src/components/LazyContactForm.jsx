"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useRef, useState } from "react";

function FormPlaceholder({ copy }) {
  return (
    <div className="min-h-[1040px] sm:min-h-[740px]" role="status">
      {copy.loadingForm}
    </div>
  );
}

const ContactForm = dynamic(() => import("./ContactForm"));

export default function LazyContactForm({ copy }) {
  const container = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "600px" });

    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      {ready ? (
        <Suspense fallback={<FormPlaceholder copy={copy} />}>
          <ContactForm copy={copy} />
        </Suspense>
      ) : (
        <FormPlaceholder copy={copy} />
      )}
    </div>
  );
}
