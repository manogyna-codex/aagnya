"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const logoKey = "aagnya_custom_logo";
const defaultLogo = "/logos/IMG-20261128-WA0013.jpg.jpeg";

export function CompanyLogo() {
  const inputRef = useRef(null);
  const [logo, setLogo] = useState(defaultLogo);

  useEffect(() => {
    try {
      const savedLogo = window.localStorage.getItem(logoKey);
      if (savedLogo?.startsWith("data:image/")) setLogo(savedLogo);
    } catch {
      // The company emblem also works with browser storage disabled.
    }
  }, []);

  function selectLogo(event) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file?.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      const data = reader.result;
      setLogo(data);
      try {
        window.localStorage.setItem(logoKey, data);
      } catch {
        // An image over the storage quota still works for this visit.
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <>
      <button type="button" aria-label="Change company logo on this device" title="Change company logo on this device" onClick={() => inputRef.current?.click()} className="grid size-10 shrink-0 place-items-center rounded-md sm:size-11">
        <Image alt="" src={logo} width={38} height={44} className="h-10 w-9 object-contain" onError={() => setLogo(defaultLogo)} />
      </button>
      <input ref={inputRef} type="file" accept="image/*" onChange={selectLogo} hidden />
    </>
  );
}
