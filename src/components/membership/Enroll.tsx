"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { enrollSteps, formatVnd, plans } from "@/data/membership";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

type Values = { fullName: string; phone: string; email: string; plan: string; note: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;
const initial: Values = { fullName: "", phone: "", email: "", plan: "plus", note: "", website: "" };

const cleanPhone = (p: string) => p.replace(/[\s.\-()]/g, "");

function validate(v: Values): Errors {
  const e: Errors = {};
  const name = v.fullName.trim();
  if (!name) e.fullName = "Vui lòng nhập họ và tên.";
  else if (name.length < 2 || name.length > 60) e.fullName = "Họ và tên cần từ 2 đến 60 ký tự.";
  const phone = cleanPhone(v.phone);
  if (!phone) e.phone = "Vui lòng nhập số điện thoại / Zalo.";
  else if (!/^(\+?84|0)\d{9,10}$/.test(phone)) e.phone = "Số điện thoại chưa hợp lệ (ví dụ: 0912 345 678).";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Email chưa đúng định dạng.";
  if (!plans.some((p) => p.id === v.plan)) e.plan = "Vui lòng chọn gói học.";
  return e;
}

const input = (err?: string) =>
  cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-[16px] outline-none transition placeholder:text-ink-soft/60 focus:border-rose focus:ring-4 focus:ring-sakura",
    err ? "border-red-400" : "border-beige-dark",
  );

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-beige-dark/60 py-2.5 last:border-0">
      <span className="text-sm text-ink-soft">{label}</span>
      <span className="flex min-w-0 items-center gap-2">
        <span className="text-right font-semibold break-all">{value}</span>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {}
          }}
          className="shrink-0 rounded-full bg-sakura-50 px-2.5 py-1 text-xs font-semibold text-rose hover:bg-sakura"
          aria-label={`Sao chép ${label}`}
        >
          {copied ? "Đã chép" : "Chép"}
        </button>
      </span>
    </div>
  );
}

export function Enroll() {
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [submitted, setSubmitted] = useState<Values | null>(null);

  // Bấm "Chọn gói ..." ở bảng giá → tự chọn gói trong form
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-plan]");
      if (el?.dataset.plan) setValues((v) => ({ ...v, plan: el.dataset.plan! }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (values.website) return;
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`m-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    const plan = plans.find((p) => p.id === values.plan)!;
    const { website: _hp, ...payload } = values;
    void _hp;
    try {
      if (siteConfig.formEndpoint) {
        await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ type: "Đăng ký khóa học video", ...payload, planName: plan.name, submittedAt: new Date().toISOString() }),
        });
      }
    } catch {
      // Vẫn hiển thị thông tin chuyển khoản; học viên gửi xác nhận qua Zalo
    }
    trackEvent("begin_checkout", { plan: plan.id });
    setSubmitted(values);
    setStatus("done");
  }

  const { payment } = siteConfig;
  const hasBank = Boolean(payment.bankId && payment.accountNumber && payment.accountName);

  let paymentPanel: React.ReactNode = null;
  if (status === "done" && submitted) {
    const plan = plans.find((p) => p.id === submitted.plan)!;
    const transferContent = `${payment.transferPrefix} ${cleanPhone(submitted.phone)}`;
    const qs = new URLSearchParams({ addInfo: transferContent, accountName: payment.accountName });
    if (plan.price) qs.set("amount", String(plan.price));
    const qrUrl = `https://img.vietqr.io/image/${encodeURIComponent(payment.bankId)}-${encodeURIComponent(payment.accountNumber)}-compact2.png?${qs}`;

    paymentPanel = (
      <div role="status" className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-sakura text-rose"><Icon name="check" className="h-6 w-6" /></span>
          <div>
            <h3 className="text-xl font-bold">Đã ghi nhận đăng ký!</h3>
            <p className="text-sm text-ink-soft">Gói <strong>{plan.name}</strong> · {submitted.fullName}</p>
          </div>
        </div>

        {hasBank ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-[180px_1fr] sm:items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qrUrl} alt="Mã QR chuyển khoản" width={180} height={180} className="mx-auto aspect-square w-[180px] rounded-2xl border border-beige-dark bg-white object-contain p-1" />
            <div className="rounded-2xl bg-cream px-4 py-1">
              {payment.bankName && <CopyRow label="Ngân hàng" value={payment.bankName} />}
              <CopyRow label="Số tài khoản" value={payment.accountNumber} />
              <CopyRow label="Chủ tài khoản" value={payment.accountName} />
              {plan.price && <CopyRow label="Số tiền" value={formatVnd(plan.price)} />}
              <CopyRow label="Nội dung CK" value={transferContent} />
            </div>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border-2 border-dashed border-kin/60 bg-[#fbf3e4] p-5 text-sm leading-7 text-[#7a5a26]">
            Thông tin chuyển khoản đang được cập nhật. Fumie sẽ gửi số tài khoản và học phí cho bạn qua Zalo. Nội dung chuyển khoản của bạn: <strong>{transferContent}</strong>
          </div>
        )}

        <ol className="mt-6 space-y-2 text-sm leading-6">
          <li><strong>1.</strong> {hasBank ? "Quét mã QR hoặc chuyển khoản theo thông tin trên" : "Chuyển khoản theo thông tin Fumie gửi"}, ghi đúng nội dung <strong>{transferContent}</strong>.</li>
          <li><strong>2.</strong> Gửi ảnh chụp giao dịch cho Fumie qua Zalo.</li>
          <li><strong>3.</strong> Fumie xác nhận, kích hoạt và gửi hướng dẫn vào học cho bạn.</li>
        </ol>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={siteConfig.social.zalo} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0068ff] px-6 py-3.5 font-semibold text-white">
            <Icon name="send" className="h-4 w-4" /> Gửi xác nhận qua Zalo
          </a>
          <button type="button" onClick={() => { setStatus("idle"); setValues(initial); }} className="rounded-full border border-rose/40 px-6 py-3.5 text-sm font-semibold text-rose">
            Đăng ký cho người khác
          </button>
        </div>
      </div>
    );
  }

  return (
    <section id="dang-ky" className="section relative overflow-hidden bg-gradient-to-br from-sakura via-sakura-50 to-beige">
      <div className="container-x relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <p className="jp mb-3 text-sm tracking-[0.3em] text-rose">お申し込み</p>
          <h2 className="text-2xl leading-snug font-bold text-balance sm:text-3xl lg:text-[2.1rem]">Đăng ký học chỉ với 4 bước</h2>
          <p className="mt-4 leading-8 text-ink-soft">Thanh toán bằng chuyển khoản ngân hàng hoặc quét mã QR. Không cần thẻ quốc tế, không tự động trừ tiền.</p>
          <ol className="mt-8 space-y-4">
            {enrollSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose font-bold text-white">{i + 1}</span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-sm leading-6 text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={120}>
          {paymentPanel ?? (
            <form onSubmit={onSubmit} noValidate aria-label="Form đăng ký khóa học video" className="rounded-3xl bg-white p-6 shadow-lift sm:p-8">
              <fieldset>
                <legend className="mb-3 text-sm font-semibold">Chọn gói học <span className="text-rose">*</span></legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {plans.map((p) => (
                    <label
                      key={p.id}
                      className={cn(
                        "relative flex cursor-pointer flex-col rounded-2xl border-2 p-4 transition",
                        values.plan === p.id ? "border-rose bg-sakura-50" : "border-beige-dark hover:border-rose/50",
                      )}
                    >
                      <input type="radio" name="plan" value={p.id} id={p.id === plans[0].id ? "m-plan" : undefined} checked={values.plan === p.id} onChange={set("plan")} className="sr-only" />
                      <span className="font-bold">{p.name}</span>
                      <span className="mt-1 text-sm text-ink-soft">{p.price !== null ? `${formatVnd(p.price)} / ${p.period}` : `Theo ${p.period}`}</span>
                      {values.plan === p.id && <Icon name="check" className="absolute top-3 right-3 h-5 w-5 text-rose" />}
                    </label>
                  ))}
                </div>
                {errors.plan && <p role="alert" className="mt-1.5 text-sm text-red-600">{errors.plan}</p>}
              </fieldset>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="m-fullName" className="mb-1.5 block text-sm font-semibold">Họ và tên <span className="text-rose">*</span></label>
                  <input id="m-fullName" autoComplete="name" value={values.fullName} onChange={set("fullName")} className={input(errors.fullName)} placeholder="Nguyễn Văn A" aria-invalid={!!errors.fullName} />
                  {errors.fullName && <p role="alert" className="mt-1.5 text-sm text-red-600">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="m-phone" className="mb-1.5 block text-sm font-semibold">Số điện thoại / Zalo <span className="text-rose">*</span></label>
                  <input id="m-phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={input(errors.phone)} placeholder="0912 345 678" aria-invalid={!!errors.phone} />
                  {errors.phone && <p role="alert" className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="m-email" className="mb-1.5 block text-sm font-semibold">Email <span className="font-normal text-ink-soft">(không bắt buộc)</span></label>
                  <input id="m-email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={input(errors.email)} placeholder="ban@email.com" aria-invalid={!!errors.email} />
                  {errors.email && <p role="alert" className="mt-1.5 text-sm text-red-600">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="m-note" className="mb-1.5 block text-sm font-semibold">Trình độ / ghi chú <span className="font-normal text-ink-soft">(không bắt buộc)</span></label>
                  <textarea id="m-note" rows={3} value={values.note} onChange={set("note")} className={input()} placeholder="Ví dụ: Mình đang học N4, muốn sửa phát âm để giao tiếp tự nhiên hơn." />
                </div>
                <input type="text" name="website" value={values.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              </div>

              <button type="submit" disabled={status === "sending"} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-rose py-4 font-semibold tracking-wide text-white shadow-[0_10px_24px_-10px_rgb(184_92_112/0.8)] transition hover:bg-rose-dark disabled:opacity-70">
                {status === "sending" ? "Đang xử lý..." : <>TIẾP TỤC ĐẾN THANH TOÁN <Icon name="arrow" className="h-4 w-4" /></>}
              </button>
              <p className="mt-3 text-center text-xs text-ink-soft">Thông tin chỉ dùng để kích hoạt khóa học và liên hệ với bạn.</p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
