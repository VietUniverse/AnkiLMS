"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, LogIn, ArrowLeft, LoaderCircle } from "lucide-react";
import { ApiClient, UserProfile } from "../../lib/apiClient";
import { useApp } from "../../contexts/AppProvider";
import { TranslationLanguage } from "../../lib/translationPreference";
import { PolicyAcceptance } from "../../components/PolicyAcceptance";
import { STUDY_BACKGROUND_GALLERY } from "../../lib/studyBackground";

const LOGIN_BACKGROUNDS = ["/images/login-bg.webp", ...STUDY_BACKGROUND_GALLERY];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Ba bước: nhập email → đã có tài khoản thì hỏi mật khẩu, chưa có thì mở form đăng ký.
type Step = "email" | "password" | "register";

const inputStyle = { backgroundColor: "#132247", color: "#ffffff" } as const;
const inputClass =
  "w-full px-4 py-3.5 rounded-xl text-white text-xs placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-inner border-0";
const primaryButtonClass =
  "w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-blue-500 active:scale-[0.99] text-white font-extrabold text-sm transition flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer";

export default function LoginPage() {
  const router = useRouter();
  const { currentUser, setCurrentUser, isAuthReady } = useApp();

  // Chọn ảnh nền sau khi mount: random lúc render sẽ lệch với HTML dựng sẵn (static export).
  const [background, setBackground] = useState<string | null>(null);
  useEffect(() => {
    const timer = setTimeout(() => setBackground(LOGIN_BACKGROUNDS[Math.floor(Math.random() * LOGIN_BACKGROUNDS.length)]), 0);
    return () => clearTimeout(timer);
  }, []);

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [name, setName] = useState("");
  // Tài khoản tạo bằng Google không có mật khẩu: chỉ sang nút Google thay vì hiện ô mật khẩu.
  const [googleOnly, setGoogleOnly] = useState(false);
  // Đăng ký không còn hỏi ngôn ngữ: mặc định Hàn – Việt, đổi sau trong hồ sơ nếu cần.
  const translationLanguage: TranslationLanguage = "vi";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [acceptedPolicies, setAcceptedPolicies] = useState(false);
  const [verificationNotice, setVerificationNotice] = useState<"success" | "invalid" | null>(null);

  // Luôn khóa dark theme khi ở trang login để giữ chuẩn style Anime Dark Glass
  useEffect(() => {
    const prevTheme = document.documentElement.dataset.theme;
    document.documentElement.dataset.theme = "dark";
    return () => {
      document.documentElement.dataset.theme = prevTheme || "light";
    };
  }, []);

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get("email_verified");
    if (status === "success" || status === "invalid") setVerificationNotice(status);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authError = params.get("auth_error");
    if (!authError) return;

    const messages: Record<string, string> = {
      oauth_invalid_request: "Yêu cầu đăng nhập không hợp lệ. Vui lòng thử lại.",
      oauth_state_expired: "Phiên đăng nhập đã hết hạn. Vui lòng thử lại.",
      oauth_not_configured: "Đăng nhập Google chưa được cấu hình trên máy chủ.",
      oauth_token_failed: "Google không xác nhận được đăng nhập. Vui lòng thử lại.",
      oauth_profile_failed: "Không lấy được hồ sơ Google. Vui lòng thử lại.",
      oauth_email_unverified: "Tài khoản Google cần có email đã xác minh.",
      oauth_account_failed: "Không thể tạo tài khoản. Vui lòng thử lại.",
      oauth_failed: "Đăng nhập Google gặp lỗi. Vui lòng thử lại.",
    };
    setError(messages[authError] || "Đăng nhập Google thất bại. Vui lòng thử lại.");

    params.delete("auth_error");
    const query = params.toString();
    window.history.replaceState({}, document.title, `${window.location.pathname}${query ? `?${query}` : ""}`);
  }, []);

  // Nếu người dùng đã đăng nhập, tự động chuyển về trang chủ
  useEffect(() => {
    if (isAuthReady && currentUser) {
      router.replace("/");
    }
  }, [isAuthReady, currentUser, router]);

  const handleGoogleLogin = () => {
    ApiClient.loginWithGoogle(translationLanguage);
  };

  // Tài khoản đăng ký cũ bằng tên (không có @) vẫn vào được: quy về @haechivn.local.
  const normalize = (value: string) => {
    const v = value.trim().toLowerCase();
    return v.includes("@") ? v : `${v}@haechivn.local`;
  };
  const looksValid = (value: string) =>
    value.includes("@") ? EMAIL_PATTERN.test(value) : /^[a-z0-9._-]{2,32}$/.test(value);

  const finishLogin = (user: UserProfile) => {
    setCurrentUser(user);
    router.push("/");
  };

  // Bước 1: hỏi máy chủ email đã có tài khoản chưa, để hiện đúng ô cần nhập.
  const handleEmailStep = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = normalize(email);
    if (!looksValid(email.trim().toLowerCase())) {
      setError("Email chưa đúng. Ví dụ: tenban@gmail.com");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    setGoogleOnly(false);
    try {
      const { exists, hasPassword } = await ApiClient.checkEmail(value);
      setEmail(value);
      if (!exists) setStep("register");
      else if (!hasPassword) setGoogleOnly(true);
      else setStep("password");
    } catch (err: any) {
      setError(err.message || "Không kiểm tra được email. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setError("Vui lòng nhập mật khẩu.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      finishLogin(await ApiClient.login(normalize(email), password));
    } catch (err: any) {
      setError(err.message || "Đăng nhập thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterStep = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập họ và tên.");
      return;
    }
    if (password.length < 8) {
      setError("Mật khẩu phải có ít nhất 8 ký tự.");
      return;
    }
    if (password !== passwordConfirm) {
      setError("Hai lần nhập mật khẩu không khớp.");
      return;
    }
    if (!acceptedPolicies) {
      setError("Bạn cần đồng ý các điều khoản và chính sách trước khi tạo tài khoản.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const registration = await ApiClient.register(normalize(email), name.trim(), password, translationLanguage, acceptedPolicies);
      if (!registration.user) {
        setSuccess(registration.message || "Hãy kiểm tra email để xác minh tài khoản.");
        setStep("email");
        setPassword("");
        return;
      }
      finishLogin(registration.user);
    } catch (err: any) {
      setError(err.message || "Đăng ký thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const backToEmail = () => {
    setStep("email");
    setPassword("");
    setError(null);
    setGoogleOnly(false);
  };

  const googleIcon = (
    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );

  const emailChip = (
    <button type="button" onClick={backToEmail} className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-slate-200 cursor-pointer">
      <ArrowLeft className="w-3.5 h-3.5" />
      {email}
    </button>
  );

  return (
    <div
      className="login-page-root min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-10 relative font-sans overflow-y-auto"
      style={{
        backgroundColor: "#020617",
        backgroundImage: background ? `url('${background}')` : undefined,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay để ảnh nền sâu và không bị chói */}
      <div className="fixed inset-0 pointer-events-none" style={{ backgroundColor: "rgba(2, 6, 23, 0.35)" }} />

      {/* Main Box - Khối nguyên khối màu không viền, đổ bóng sâu. Nền do 2 cột tự tô để cột phải còn 85% opacity. */}
      <div
        className="relative z-10 w-full max-w-5xl rounded-3xl shadow-2xl shadow-black/95 text-white overflow-hidden animate-fadeIn border-0"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          {/* Cột trái: Thương hiệu */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-8 border-0" style={{ backgroundColor: "#0b1329" }}>
            <div className="space-y-3 text-center">
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                Haechi<span className="text-blue-400">VN</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 font-medium leading-relaxed">
                Trang học tiếng Hàn của người lười làm cho những người lười!
              </p>
            </div>
          </div>

          {/* Cột phải: Google trước, email sau */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center space-y-5 border-0" style={{ backgroundColor: "rgba(7, 13, 26, 0.85)" }}>
            <div className="text-center">
              <h2 className="text-2xl font-black tracking-tight text-white">Vào học</h2>
              <p className="mt-1 text-[11px] font-semibold text-slate-400">
                {step === "email" ? "Chọn cách vào nhanh nhất" : step === "password" ? "Nhập mật khẩu của bạn" : "Tạo tài khoản mới"}
              </p>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl text-rose-300 text-xs font-semibold animate-fadeIn text-center border-0" style={{ backgroundColor: "rgba(244, 63, 94, 0.2)" }}>
                {error}
              </div>
            )}
            {success && <div className="rounded-xl bg-emerald-500/10 p-3.5 text-center text-xs font-semibold text-emerald-300">{success}</div>}
            {verificationNotice === "success" && (
              <div className="rounded-xl bg-emerald-500/10 p-3.5 text-center text-xs font-semibold text-emerald-300">Email đã được xác minh. Bạn có thể đăng nhập.</div>
            )}
            {verificationNotice === "invalid" && (
              <div className="rounded-xl bg-amber-500/10 p-3.5 text-center text-xs font-semibold text-amber-300">
                Liên kết xác minh không hợp lệ hoặc đã hết hạn. Hãy đăng ký lại để nhận liên kết mới.
              </div>
            )}

            {/* 1. Google lên đầu */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3.5 rounded-xl bg-white text-slate-900 font-extrabold text-sm flex items-center justify-center gap-3 transition hover:bg-slate-100 active:scale-[0.99] cursor-pointer"
            >
              {googleIcon}
              <span>Vào học bằng tài khoản Google</span>
            </button>

            <div className="relative flex items-center justify-center py-1">
              <div className="w-full h-px bg-slate-800" />
              <span className="absolute px-3 bg-[#070d1a] text-[11px] font-bold text-slate-500 uppercase tracking-widest rounded-full">hoặc dùng email</span>
            </div>

            {/* 2. Email → mật khẩu (đã có tài khoản) hoặc form đăng ký (chưa có) */}
            {step === "email" && (
              <form onSubmit={handleEmailStep} className="space-y-3.5">
                <input
                  type="text"
                  inputMode="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email của bạn"
                  style={inputStyle}
                  className={inputClass}
                />
                <button type="submit" disabled={loading} className={primaryButtonClass}>
                  {loading ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                  <span>Tiếp tục</span>
                </button>
                {googleOnly && (
                  <p className="text-center text-[11px] font-semibold text-amber-300">Email này tạo tài khoản bằng Google. Bấm nút Google ở trên để vào học.</p>
                )}
              </form>
            )}

            {step === "password" && (
              <form onSubmit={handlePasswordStep} className="space-y-3.5">
                {emailChip}
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu"
                  style={inputStyle}
                  className={inputClass}
                />
                <button type="submit" disabled={loading} className={primaryButtonClass}>
                  {loading ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                  <span>Vào học</span>
                </button>
                <Link href="/forgot-password" className="block text-center text-[11px] font-semibold text-blue-400 hover:text-blue-300">
                  Quên mật khẩu?
                </Link>
              </form>
            )}

            {step === "register" && (
              <form onSubmit={handleRegisterStep} className="space-y-3.5">
                {emailChip}
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Họ và tên" style={inputStyle} className={inputClass} />
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mật khẩu (ít nhất 8 ký tự)"
                  style={inputStyle}
                  className={inputClass}
                />
                <input
                  type="password"
                  autoComplete="new-password"
                  required
                  value={passwordConfirm}
                  onChange={(e) => setPasswordConfirm(e.target.value)}
                  placeholder="Nhập lại mật khẩu"
                  aria-invalid={passwordConfirm !== "" && passwordConfirm !== password}
                  style={inputStyle}
                  className={inputClass}
                />
                <PolicyAcceptance checked={acceptedPolicies} onChange={setAcceptedPolicies} />
                <button type="submit" disabled={loading} className={primaryButtonClass}>
                  {loading ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
                  <span>Tạo tài khoản & Vào học</span>
                </button>
              </form>
            )}

            {step === "email" && <p className="text-center text-[11px] font-semibold text-slate-500">Chưa có tài khoản? Nhập email ở trên, form đăng ký sẽ tự mở.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
