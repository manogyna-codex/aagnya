"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { InquiryForm } from "./InquiryForm";

const DirectoryContext = createContext(null);
const tabs = [
  { id: "capabilities", label: "Capabilities", title: "Capabilities & scope" },
  { id: "quality", label: "Quality", title: "Quality assurance framework" },
  { id: "sectors", label: "Sectors", title: "Target sectors" },
  { id: "about", label: "About", title: "About AAGNYA Q&PRO LLP" },
  { id: "contact", label: "Inquiry", title: "Project inquiry" },
];

export function DirectoryButton({ tab, item = null, children, ...props }) {
  const openDirectory = useContext(DirectoryContext);
  return (
    <button type="button" aria-haspopup="dialog" {...props} onClick={(event) => openDirectory(tab, item, event.currentTarget)}>
      {children}
    </button>
  );
}

export function SiteInteractions({ children, panels }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const triggerRef = useRef(null);
  const [{ tab, item }, setView] = useState({ tab: "capabilities", item: null });
  const currentTab = tabs.find(({ id }) => id === tab);

  useEffect(() => {
    const body = bodyRef.current;
    body.scrollTop = 0;
    if (tab === "capabilities" && item !== null && dialogRef.current.open) {
      const detail = body.querySelector("#capabilities-list")?.children.item(item);
      detail?.focus({ preventScroll: true });
      detail?.scrollIntoView({ block: "start" });
    }
  }, [tab, item]);

  function openDirectory(nextTab, nextItem, trigger) {
    triggerRef.current = trigger;
    setView({ tab: nextTab, item: nextItem });
    dialogRef.current.showModal();
    if (nextTab === tab && nextItem === item) {
      bodyRef.current.scrollTop = 0;
    }
  }

  function restoreTrigger() {
    setView(({ tab: activeTab }) => ({ tab: activeTab, item: null }));
    triggerRef.current?.focus({ preventScroll: true });
  }

  function navigateTabs(event) {
    const index = tabs.findIndex(({ id }) => id === tab);
    let nextIndex;
    switch (event.key) {
      case "ArrowLeft": nextIndex = (index + tabs.length - 1) % tabs.length; break;
      case "ArrowRight": nextIndex = (index + 1) % tabs.length; break;
      case "Home": nextIndex = 0; break;
      case "End": nextIndex = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const nextTab = tabs[nextIndex].id;
    setView({ tab: nextTab, item: null });
    event.currentTarget.children.item(nextIndex)?.focus();
  }

  return (
    <DirectoryContext.Provider value={openDirectory}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="directory-title"
        className="directory fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[42rem] flex-col bg-white text-slate-800 shadow-drawer"
        onClose={restoreTrigger}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close();
        }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-brand-border px-4 py-4 sm:px-7">
          <h2 id="directory-title" className="font-display text-xl font-bold text-brand-navy">{currentTab.title}</h2>
          <button type="button" autoFocus aria-label="Close details" onClick={() => dialogRef.current.close()} className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-bgLight text-brand-navy hover:bg-slate-200">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div role="tablist" aria-label="Company details" onKeyDown={navigateTabs} className="flex shrink-0 gap-1 overflow-x-auto border-b border-brand-border bg-brand-bgLight px-3 sm:gap-4 sm:px-7">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`directory-tab-${id}`}
              aria-controls={`directory-panel-${id}`}
              aria-selected={id === tab}
              tabIndex={id === tab ? 0 : -1}
              className="min-h-12 shrink-0 border-b-2 border-transparent px-1.5 text-sm font-semibold text-brand-muted outline-offset-[-3px] hover:text-brand-navy aria-selected:border-brand-blue aria-selected:text-brand-deepBlue"
              onClick={() => setView({ tab: id, item: null })}
            >
              {label}
            </button>
          ))}
        </div>
        <div ref={bodyRef} className="min-h-0 flex-1 scroll-pt-4 overflow-y-auto overscroll-contain px-4 py-6 sm:p-7">
          {tabs.map(({ id }) => (
            <div key={id} role="tabpanel" id={`directory-panel-${id}`} aria-labelledby={`directory-tab-${id}`} hidden={tab !== id} tabIndex={id === "contact" ? undefined : 0}>
              {id === "contact" ? <InquiryForm /> : panels[id]}
            </div>
          ))}
        </div>
      </dialog>
    </DirectoryContext.Provider>
  );
}
