"use client";

import { useEffect, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { courses } from "@/data/courses";
import { trackEvent } from "@/lib/analytics";
import { goalOptions, levelOptions, validateConsult, type ConsultForm, type FormErrors } from "@/lib/validation";
import { cn } from "@/lib/utils";
import { ZaloLink } from "./ZaloLink";
import { Icon } from "./Icon";

const initial: ConsultForm = { fullName: "", phone: "", email: "", course: "", level: "", goal: "", message: "", website: "" };

const fieldCls = (err?: string) =>
  cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-[16px] text-ink transition outline-none placeholder:text-ink-soft/60 focus:border-rose focus:ring-4 focus:ring-sakura",
    err ? "border-red-400" : "border-beige-dark",
  );

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label} {required ? <span className="text-rose">*</span> : <span className="font-normal text-ink-soft">(không bắt buộc)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ConsultForm>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  // Tự chọn khóa học khi đến từ nút "Đăng ký tư vấn" của một khóa (?khoa-hoc=slug)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("khoa-hoc");
    const c = courses.find((x) => x.slug === slug);
    if (c) setValues((v) => ({ ...v, course: c.title }));
    if (params.get("muc-dich") === "hoc-phi") setValues((v) => ({ ...v, message: v.message || "Tôi muốn được tư vấn học phí." }));
  }, []);

  const set = (k: keyof ConsultForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (values.website) return; // bot
    const errs = validateConsult(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setStatus("sending");
    try {
      const { website: _hp, ...payload } = values;
      void _hp;
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          // Tên mục bằng tiếng Việt để email thông báo dễ đọc
          body: JSON.stringify({
            _subject: `Đăng ký tư vấn mới – ${payload.fullName}`,
            "Họ và tên": payload.fullName,
            "Số điện thoại / Zalo": payload.phone,
            // Formspree chỉ nhận mục Email khi là địa chỉ hợp lệ → bỏ trống thì không gửi mục này
            ...(payload.email ? { Email: payload.email, _replyto: payload.email } : {}),
            "Khóa học quan tâm": payload.course,
            "Trình độ hiện tại": payload.level,
            "Mục tiêu học tập": payload.goal || "(không chọn)",
            "Nội dung cần tư vấn": payload.message || "(không có)",
            "Thời gian gửi": new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
            "Trang gửi": window.location.href,
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        // Chế độ demo: chưa cấu hình NEXT_PUBLIC_FORM_ENDPOINT
        await new Promise((r) => setTimeout(r, 700));
        console.info("[Form tư vấn – demo]", payload);
      }
      trackEvent("generate_lead", { course: values.course });
      setStatus("success");
      setValues(initial);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-lift sm:p-12">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-sakura text-rose">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h3 className="mt-5 text-2xl font-bold">Gửi thông tin thành công!</h3>
        <p className="jp mt-1 text-rose">ありがとうございます！</p>
        <p className="mt-4 max-w-md leading-7 text-ink-soft">
          Cảm ơn bạn đã quan tâm. Fumie sẽ liên hệ với bạn qua số điện thoại / Zalo đã đăng ký để tư vấn lộ trình phù hợp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ZaloLink className="rounded-full bg-[#0068ff] px-6 py-3 text-sm font-semibold text-white">Nhắn Zalo ngay</ZaloLink>
          <button type="button" onClick={() => setStatus("idle")} className="rounded-full border border-rose/40 px-6 py-3 text-sm font-semibold text-rose">Gửi thêm thông tin</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 shadow-lift sm:p-8" aria-label="Form đăng ký tư vấn">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Họ và tên" required error={errors.fullName}>
          <input id="fullName" name="fullName" autoComplete="name" value={values.fullName} onChange={set("fullName")} className={fieldCls(errors.fullName)} placeholder="Nguyễn Văn A" aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined} />
        </Field>
        <Field id="phone" label="Số điện thoại / Zalo" required error={errors.phone}>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} className={fieldCls(errors.phone)} placeholder="0912 345 678" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} className={fieldCls(errors.email)} placeholder="ban@email.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        </Field>
        <Field id="course" label="Khóa học quan tâm" required error={errors.course}>
          <select id="course" name="course" value={values.course} onChange={set("course")} className={fieldCls(errors.course)} aria-invalid={!!errors.course}>
            <option value="">— Chọn khóa học —</option>
            {courses.map((c) => <option key={c.slug} value={c.title}>{c.title}</option>)}
            <option value="Chưa xác định – cần tư vấn">Chưa xác định – cần tư vấn</option>
          </select>
        </Field>
        <Field id="level" label="Trình độ hiện tại" required error={errors.level}>
          <select id="level" name="level" value={values.level} onChange={set("level")} className={fieldCls(errors.level)} aria-invalid={!!errors.level}>
            <option value="">— Chọn trình độ —</option>
            {levelOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <Field id="goal" label="Mục tiêu học tập" error={errors.goal}>
          <select id="goal" name="goal" value={values.goal} onChange={set("goal")} className={fieldCls(errors.goal)}>
            <option value="">— Chọn mục tiêu —</option>
            {goalOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Nội dung cần tư vấn" error={errors.message}>
            <textarea id="message" name="message" rows={4} value={values.message} onChange={set("message")} className={fieldCls(errors.message)} placeholder="Ví dụ: Mình đã học xong N5 nhưng giao tiếp còn yếu, có thể học buổi tối các ngày trong tuần..." />
          </Field>
        </div>
        {/* honeypot */}
        <input type="text" name="website" value={values.website} onChange={set("website")} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          Gửi thông tin chưa thành công. Vui lòng thử lại hoặc nhắn tin trực tiếp qua Zalo.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-rose py-4 font-semibold tracking-wide text-white shadow-[0_10px_24px_-10px_rgb(184_92_112/0.8)] transition hover:bg-rose-dark disabled:opacity-70"
      >
        {status === "sending" ? "Đang gửi..." : <>GỬI THÔNG TIN TƯ VẤN <Icon name="send" className="h-4 w-4" /></>}
      </button>
      <p className="mt-3 text-center text-xs text-ink-soft">Thông tin của bạn chỉ được dùng để liên hệ tư vấn khóa học.</p>
    </form>
  );
}
