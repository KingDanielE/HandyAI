import type { ReactNode } from "react";
import type { Dictionary } from "@/content/translations";
import { CheckIcon, DoubleCheckIcon } from "./icons";

/**
 * A static, WhatsApp-style mock conversation (no JS). Messages "from" handy AI
 * sit on the inline-end side, like your own messages do in WhatsApp, so the
 * layout mirrors correctly in Hebrew and English.
 */
export function WhatsAppMock({ t }: { t: Dictionary["chat"] }) {
  return (
    <figure className="relative mx-auto w-full max-w-sm">
      <figcaption className="sr-only">{t.caption}</figcaption>

      <div className="overflow-hidden rounded-[2rem] border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(15,60,55,0.35)]">
        {/* Chat header */}
        <div className="flex items-center gap-3 border-b border-border bg-surface px-4 py-3">
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent-text">
            {t.contactName.trim().charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{t.contactName}</p>
            <p className="text-xs leading-snug text-muted">{t.contactStatus}</p>
          </div>
          <span className="shrink-0 rounded-full border border-dashed border-border px-2 py-0.5 text-[11px] font-medium text-muted">
            {t.illustrativeBadge}
          </span>
        </div>

        {/* Conversation */}
        <div className="flex flex-col gap-2.5 bg-chat-bg px-3 py-4 text-[14px] leading-relaxed">
          <SystemPill>{t.newRequest}</SystemPill>
          <Bubble from="ai" time={t.time1}>{t.msgAiAsk}</Bubble>
          <Bubble from="contractor" time={t.time2}>{t.msgContractorReply}</Bubble>
          <Bubble from="ai" time={t.time3}>{t.msgAiForward}</Bubble>

          {/* What the property manager sees */}
          <div className="my-1 rounded-2xl border border-accent/40 bg-surface p-3.5 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-accent-text">{t.approvalTitle}</p>
            <div className="mt-2 grid gap-0.5 text-[13px]">
              <p className="font-semibold">{t.approvalJob}</p>
              <p className="text-muted">{t.approvalWho}</p>
              <p className="text-muted">{t.approvalWhen}</p>
              <p className="font-semibold">{t.approvalPrice}</p>
            </div>
            <div aria-hidden="true" className="mt-3 flex gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg">
                <CheckIcon className="size-3.5" />
                {t.approvalApprove}
              </span>
              <span className="inline-flex items-center rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted">
                {t.approvalMore}
              </span>
            </div>
          </div>

          <SystemPill accent>
            <CheckIcon className="size-3.5" />
            {t.approvedNotice}
          </SystemPill>
          <Bubble from="ai" time={t.time4}>{t.msgAiConfirm}</Bubble>
        </div>
      </div>
    </figure>
  );
}

function Bubble({ from, time, children }: { from: "ai" | "contractor"; time: string; children: ReactNode }) {
  const mine = from === "ai";
  return (
    <div
      className={`max-w-[85%] rounded-2xl px-3 pt-2 pb-1.5 shadow-[0_1px_1px_rgba(0,0,0,0.06)] ${
        mine ? "self-end rounded-se-md bg-chat-out" : "self-start rounded-ss-md bg-chat-in"
      }`}
    >
      <p>{children}</p>
      <p className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-muted">
        {time}
        {mine && <DoubleCheckIcon className="size-3.5 text-accent-text" />}
      </p>
    </div>
  );
}

function SystemPill({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <p
      className={`mx-auto flex max-w-[92%] items-center justify-center gap-1.5 rounded-lg px-3 py-1 text-center text-xs font-medium ${
        accent ? "bg-accent-soft text-accent-text" : "bg-surface/80 text-muted"
      }`}
    >
      {children}
    </p>
  );
}
