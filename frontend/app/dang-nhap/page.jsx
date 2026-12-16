"use client";

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Skeleton from '@/components/common/Skeleton';
import TermsModal from '@/components/legal/TermsModal';
import { GlassTabs } from '@/components/liquid-glass';
import { GlassCheckbox } from '@/components/common/GlassCheckbox';
import { BrandGlassButton } from '@/components/common/BrandButton';
import { toast } from '@/components/liquid-glass/glass-toast';
import { CheckIcon } from '@/components/common/Icons';
import { getSessionInfo } from '@/services/authApi';

// Đổi cho khớp backend của bạn. Hai endpoint dự kiến: POST /auth/login và POST /auth/register
const API_BASE_URL =
  process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:8080';

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

const INPUT_BASE =
  'mt-1.5 h-11 w-full rounded-[var(--radius-sm)] border bg-[var(--color-bg-secondary)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-2 disabled:opacity-60';
const INPUT_OK =
  'border-[var(--color-border-separator)] focus:border-[var(--color-brand-primary)] focus:ring-[var(--color-brand-primary)]/20';
const INPUT_ERR =
  'border-[var(--color-system-error)] focus:border-[var(--color-system-error)] focus:ring-[var(--color-system-error)]/20';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(0|\+84)\d{9}$/;

const INITIAL_LOGIN = { email: '', password: '', remember: true };
const INITIAL_REGISTER = { fullName: '', email: '', phone: '', password: '', confirm: '', agree: false };

// ---------- Kiểm tra dữ liệu ----------
function validateLogin(v) {
  const e = {};
  if (!v.email.trim()) e.email = 'Vui lòng nhập email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Email chưa đúng định dạng.';
  if (!v.password) e.password = 'Vui lòng nhập mật khẩu.';
  return e;
}

function validateRegister(v) {
  const e = {};
  if (!v.fullName.trim()) e.fullName = 'Vui lòng nhập họ và tên.';
  if (!v.email.trim()) e.email = 'Vui lòng nhập email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Email chưa đúng định dạng.';
  if (!v.phone.trim()) e.phone = 'Vui lòng nhập số điện thoại.';
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0 hoặc +84.';
  if (!v.password) e.password = 'Vui lòng nhập mật khẩu.';
  else if (v.password.length < 8) e.password = 'Mật khẩu cần ít nhất 8 ký tự.';
  else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v.password))
    e.password = 'Mật khẩu cần ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số.';
  if (!v.confirm) e.confirm = 'Vui lòng nhập lại mật khẩu.';
  else if (v.confirm !== v.password) e.confirm = 'Mật khẩu nhập lại chưa khớp.';
  if (!v.agree) e.agree = 'Bạn cần đồng ý với điều khoản để tiếp tục.';
  return e;
}

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score;
}

const STRENGTH_LABEL = ['Quá yếu', 'Yếu', 'Trung bình', 'Khá', 'Mạnh'];
const STRENGTH_COLOR = [
  'bg-[var(--color-system-error)]',
  'bg-[var(--color-system-error)]',
  'bg-[var(--color-system-warning)]',
  'bg-[var(--color-system-success)]',
  'bg-[var(--color-system-success)]',
];

// ---------- Gọi API ----------
async function postJson(url, body) {
  let res;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Không kết nối được máy chủ. Vui lòng thử lại sau.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || data.error || 'Có lỗi xảy ra. Vui lòng thử lại.');
  return data;
}

// ---------- Trang ----------
export default function AuthPage() {
  const router = useRouter();

  // Trình quản lý mật khẩu của trình duyệt chèn thêm DOM/attr vào ô mật khẩu trước khi
  // React hydrate, gây lỗi hydration. Chỉ render form sau khi đã mount ở client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [tab, setTab] = useState('login'); // login | register
  const [login, setLogin] = useState(INITIAL_LOGIN);
  const [register, setRegister] = useState(INITIAL_REGISTER);
  const [loginErrors, setLoginErrors] = useState({});
  const [registerErrors, setRegisterErrors] = useState({});
  const [loginBanner, setLoginBanner] = useState({ tone: 'error', message: '' });
  const [registerBanner, setRegisterBanner] = useState({ tone: 'error', message: '' });
  const [loading, setLoading] = useState(false);
  // Tăng sau mỗi lần bấm Đăng nhập/Đăng ký để các ô sai rung lại
  const [submitTick, setSubmitTick] = useState(0);
  const [termsOpen, setTermsOpen] = useState(false);

  const isLogin = tab === 'login';

  function switchTab(next) {
    if (next === tab || loading) return;
    setTab(next);
  }

  function updateLogin(name, value) {
    setLogin((prev) => ({ ...prev, [name]: value }));
    setLoginErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    setLoginBanner((prev) => (prev.message ? { ...prev, message: '' } : prev));
  }

  function updateRegister(name, value) {
    setRegister((prev) => ({ ...prev, [name]: value }));
    setRegisterErrors((prev) => (prev[name] ? { ...prev, [name]: '' } : prev));
    setRegisterBanner((prev) => (prev.message ? { ...prev, message: '' } : prev));
  }

  // Trả về promise để action button biết khi nào xong: ném lỗi thì droplet tách ra lại,
  // còn thông báo lỗi/ô sai đã hiện trong form.
  async function handleLogin() {
    if (loading) return;

    setSubmitTick((t) => t + 1);
    const errors = validateLogin(login);
    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) throw new Error('invalid-login-form');

    setLoading(true);
    setLoginBanner({ tone: 'error', message: '' });
    try {
      await postJson('/api/auth/login', {
        email: login.email.trim(),
        password: login.password,
        rememberMe: login.remember,
      });

      // Đưa từng vai trò về đúng khu vực của mình: quản trị vào tổng quan,
      // nhân viên vào ngay lịch chiếu, khách hàng về trang được yêu cầu trước đó.
      const session = await getSessionInfo().catch(() => null);
      const nextParam = new URLSearchParams(window.location.search).get('next');
      const safeNext =
        nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//')
          ? nextParam
          : null;

      let target = safeNext ?? '/';
      if (session?.isAdmin) target = '/quan-ly';
      else if (session?.isStaff) target = '/quan-ly/suat-chieu';

      toast.success('Đăng nhập thành công', { description: 'Chào mừng bạn trở lại Seenema.' });
      router.push(target);
    } catch (err) {
      setLoginBanner({ tone: 'error', message: err.message });
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function handleRegister() {
    if (loading) return;

    setSubmitTick((t) => t + 1);
    const errors = validateRegister(register);
    setRegisterErrors(errors);
    if (Object.keys(errors).length > 0) throw new Error('invalid-register-form');

    setLoading(true);
    setRegisterBanner({ tone: 'error', message: '' });
    try {
      await postJson(`${API_BASE_URL}/auth/register`, {
        fullName: register.fullName.trim(),
        email: register.email.trim(),
        phoneNumber: register.phone.trim(),
        password: register.password,
        confirmPassword: register.confirm,
      });
      // Đăng ký xong: chuyển sang tab đăng nhập, điền sẵn email
      setLogin({ ...INITIAL_LOGIN, email: register.email.trim() });
      setLoginErrors({});
      setLoginBanner({ tone: 'success', message: 'Đăng ký thành công. Hãy đăng nhập để tiếp tục.' });
      setRegister(INITIAL_REGISTER);
      setRegisterErrors({});
      setTab('login');
    } catch (err) {
      setRegisterBanner({ tone: 'error', message: err.message });
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] transition-colors duration-200">
      <Header />

      <main className="animate-fade-in mx-auto w-full max-w-lg flex-1 px-4 py-10 sm:py-14">
        {!mounted && (
          <div
            aria-hidden="true"
            className="rounded-[var(--radius-xl)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] px-5 pb-6 pt-12 shadow-[var(--shadow-medium)] sm:px-8 sm:pb-8"
          >
            <Skeleton width={208} height={32} className="mx-auto rounded-full" />
            <div className="mt-8 space-y-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="space-y-2">
                  <Skeleton width={64} height={12} className="rounded-full" />
                  <Skeleton shape="block" height={44} className="rounded-[var(--radius-sm)]" />
                </div>
              ))}
            </div>
          </div>
        )}

        {mounted && (
        <div className="relative">
          {/* Thanh chuyển floating: nổi phía trên thẻ, đè lên mép trên của thẻ */}
          <div className="sticky top-20 z-20 mx-auto -mb-5 flex w-fit">
            <GlassTabs
              aria-label="Đăng nhập hoặc đăng ký"
              size="lg"
              className="bg-black/10! dark:bg-black/40!"
              value={tab}
              onValueChange={switchTab}
              options={[
                { value: 'login', label: 'Đăng nhập' },
                { value: 'register', label: 'Đăng ký' },
              ]}
            />
          </div>

          <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] px-5 pb-6 pt-12 shadow-[var(--shadow-medium)] sm:px-8 sm:pb-8">
            {/* Tiêu đề: mờ dần mỗi khi đổi tab */}
            <div key={tab} className="animate-fade-in text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                {isLogin ? 'Chào mừng trở lại' : 'Tạo tài khoản mới'}
              </h1>
            </div>

            <div className="mt-6">
              {/* Panel đăng nhập */}
              <Panel active={isLogin} side="left">
                <form
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleLogin().catch(() => {});
                  }}
                >
                  <Banner tone={loginBanner.tone} message={loginBanner.message} />

                  <div className="space-y-4">
                    <Field id="login-email" label="Email" error={loginErrors.email} shakeSignal={submitTick}>
                      <input
                        id="login-email"
                        type="email"
                        autoComplete="email"
                        value={login.email}
                        onChange={(e) => updateLogin('email', e.target.value)}
                        disabled={loading}
                        placeholder="example@gmail.com"
                        aria-invalid={Boolean(loginErrors.email)}
                        className={`${INPUT_BASE} ${loginErrors.email ? INPUT_ERR : INPUT_OK}`}
                      />
                    </Field>

                    <Field id="login-password" label="Mật khẩu" error={loginErrors.password} shakeSignal={submitTick}>
                      <PasswordInput
                        id="login-password"
                        autoComplete="current-password"
                        value={login.password}
                        onChange={(v) => updateLogin('password', v)}
                        disabled={loading}
                        placeholder="Nhập mật khẩu"
                        invalid={Boolean(loginErrors.password)}
                      />
                    </Field>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                        <GlassCheckbox
                          checked={login.remember}
                          onChange={(checked) => updateLogin('remember', checked)}
                          disabled={loading}
                          color="#0066cc"
                          size="sm"
                          label="Ghi nhớ đăng nhập"
                        />
                        <button
                          type="button"
                          onClick={() => updateLogin('remember', !login.remember)}
                          disabled={loading}
                          className="cursor-pointer disabled:cursor-not-allowed"
                        >
                          Ghi nhớ đăng nhập
                        </button>
                      </div>
                      <Link
                        href="/ho-tro"
                        title="Liên hệ hỗ trợ để khôi phục mật khẩu"
                        className="text-xs font-semibold text-[var(--color-brand-primary)] transition-opacity hover:opacity-80"
                      >
                        Quên mật khẩu?
                      </Link>
                    </div>

                    {/* Nút gọn, căn giữa form; chữ giữa thân kính, droplet nằm cuối nút */}
                    <div className="flex justify-center">
                      <BrandGlassButton
                        type="submit"
                        size="md"
                        disabled={loading}
                        aria-busy={loading}
                        className="text-sm"
                        style={{ height: 40 }}
                        icon={
                          loading ? (
                            <span
                              aria-hidden="true"
                              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                            />
                          ) : null
                        }
                        iconPosition="start"
                      >
                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                      </BrandGlassButton>
                    </div>
                  </div>

                  <p className="mt-5 text-center text-xs text-[var(--color-text-secondary)]">
                    Chưa có tài khoản?{' '}
                    <button
                      type="button"
                      onClick={() => switchTab('register')}
                      className="font-semibold text-[var(--color-brand-primary)] hover:underline"
                    >
                      Đăng ký ngay
                    </button>
                  </p>
                </form>
              </Panel>

              {/* Panel đăng ký */}
              <Panel active={!isLogin} side="right">
                <form
                  noValidate
                  onSubmit={(event) => {
                    event.preventDefault();
                    handleRegister().catch(() => {});
                  }}
                >
                  <Banner tone={registerBanner.tone} message={registerBanner.message} />

                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="register-name" label="Họ và tên" error={registerErrors.fullName} shakeSignal={submitTick}>
                        <input
                          id="register-name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          value={register.fullName}
                          onChange={(e) => updateRegister('fullName', e.target.value)}
                          disabled={loading}
                          placeholder="Nguyễn Văn A"
                          aria-invalid={Boolean(registerErrors.fullName)}
                          className={`${INPUT_BASE} ${registerErrors.fullName ? INPUT_ERR : INPUT_OK}`}
                        />
                      </Field>

                      <Field id="register-phone" label="Số điện thoại" error={registerErrors.phone} shakeSignal={submitTick}>
                        <input
                          id="register-phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          maxLength={12}
                          value={register.phone}
                          onChange={(e) => updateRegister('phone', e.target.value)}
                          disabled={loading}
                          placeholder="0987654321"
                          aria-invalid={Boolean(registerErrors.phone)}
                          className={`${INPUT_BASE} ${registerErrors.phone ? INPUT_ERR : INPUT_OK}`}
                        />
                      </Field>
                    </div>

                    <Field id="register-email" label="Email" error={registerErrors.email} shakeSignal={submitTick}>
                      <input
                        id="register-email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        value={register.email}
                        onChange={(e) => updateRegister('email', e.target.value)}
                        disabled={loading}
                        placeholder="example@gmail.com"
                        aria-invalid={Boolean(registerErrors.email)}
                        className={`${INPUT_BASE} ${registerErrors.email ? INPUT_ERR : INPUT_OK}`}
                      />
                    </Field>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="register-password" label="Mật khẩu" error={registerErrors.password} shakeSignal={submitTick}>
                        <PasswordInput
                          id="register-password"
                          autoComplete="new-password"
                          value={register.password}
                          onChange={(v) => updateRegister('password', v)}
                          disabled={loading}
                          placeholder="Ít nhất 8 ký tự"
                          invalid={Boolean(registerErrors.password)}
                        />
                      </Field>

                      <Field id="register-confirm" label="Nhập lại mật khẩu" error={registerErrors.confirm} shakeSignal={submitTick}>
                        <PasswordInput
                          id="register-confirm"
                          autoComplete="new-password"
                          value={register.confirm}
                          onChange={(v) => updateRegister('confirm', v)}
                          disabled={loading}
                          placeholder="Nhập lại mật khẩu"
                          invalid={Boolean(registerErrors.confirm)}
                        />
                      </Field>
                    </div>

                    <StrengthMeter password={register.password} />

                    <div>
                      <div className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                        <GlassCheckbox
                          checked={register.agree}
                          onChange={(checked) => updateRegister('agree', checked)}
                          disabled={loading}
                          color="#0066cc"
                          size="sm"
                          label="Tôi đồng ý với điều khoản và quy định"
                        />
                        {/* Chạm vào câu chữ cũng bật/tắt ô, trừ link điều khoản */}
                        <span
                          className="cursor-pointer pt-0.5"
                          onClick={() => {
                            if (!loading) updateRegister('agree', !register.agree);
                          }}
                        >
                          Tôi đã đọc và đồng ý với{' '}
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setTermsOpen(true);
                            }}
                            aria-haspopup="dialog"
                            className="font-semibold text-[var(--color-brand-primary)] hover:underline"
                          >
                            Điều khoản & Quy định
                          </button>{' '}
                          của Seenema.
                        </span>
                      </div>
                      <FieldError id="register-agree-error" message={registerErrors.agree} />
                    </div>

                    {/* Nút gọn, căn giữa form; chữ giữa thân kính, droplet nằm cuối nút */}
                    <div className="flex justify-center">
                      <BrandGlassButton
                        type="submit"
                        size="md"
                        disabled={loading}
                        aria-busy={loading}
                        className="text-sm"
                        style={{ height: 40 }}
                        icon={
                          loading ? (
                            <span
                              aria-hidden="true"
                              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white motion-reduce:animate-none"
                            />
                          ) : null
                        }
                        iconPosition="start"
                      >
                        {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
                      </BrandGlassButton>
                    </div>
                  </div>

                  <p className="mt-5 text-center text-xs text-[var(--color-text-secondary)]">
                    Đã có tài khoản?{' '}
                    <button
                      type="button"
                      onClick={() => switchTab('login')}
                      className="font-semibold text-[var(--color-brand-primary)] hover:underline"
                    >
                      Đăng nhập
                    </button>
                  </p>
                </form>
              </Panel>
            </div>
          </div>
        </div>
        )}
      </main>

      <Footer />
      <TermsModal
        open={termsOpen}
        onClose={() => setTermsOpen(false)}
        onAgree={() => updateRegister('agree', true)}
      />
    </div>
  );
}

// ---------- Thành phần con ----------

// Cả hai panel luôn nằm trong DOM: panel đang ẩn co chiều cao về 0, mờ đi và trượt sang một bên.
// Thẻ bên ngoài tự co giãn theo chiều cao panel đang hiện.
function Panel({ active, side, children }) {
  return (
    <div
      aria-hidden={!active}
      className={`grid transition-[grid-template-rows,opacity,transform,visibility] duration-500 ${EASE} motion-reduce:transition-none ${
        active
          ? 'visible translate-x-0 grid-rows-[1fr] opacity-100'
          : `invisible grid-rows-[0fr] opacity-0 ${side === 'left' ? '-translate-x-4' : 'translate-x-4'}`
      }`}
    >
      <div className="-mx-1 overflow-hidden px-1">{children}</div>
    </div>
  );
}

function Field({ id, label, error, shakeSignal = 0, children }) {
  // Rung phần nhập khi bấm gửi mà trường này sai; rung lại mỗi lần bấm
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    if (!error) {
      setShaking(false);
      return undefined;
    }
    // Bỏ lớp rung ở khung hình hiện tại rồi gắn lại ở khung hình sau để animation chạy lại
    setShaking(false);
    const frame = requestAnimationFrame(() => setShaking(true));
    return () => cancelAnimationFrame(frame);
  }, [error, shakeSignal]);

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--color-text-secondary)]">
        {label}
      </label>
      <div
        className={shaking ? 'animate-field-shake motion-reduce:animate-none' : undefined}
        onAnimationEnd={() => setShaking(false)}
      >
        {children}
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

// Thông báo lỗi dưới ô nhập: mở ra và thu lại mượt, giữ nội dung cũ trong lúc thu lại
function FieldError({ id, message }) {
  const last = useRef('');
  if (message) last.current = message;

  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        message ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        <p id={id} role={message ? 'alert' : undefined} className="pt-1.5 text-xs text-[var(--color-system-error)]">
          {last.current}
        </p>
      </div>
    </div>
  );
}

function Banner({ tone, message }) {
  const last = useRef({ tone, message: '' });
  if (message) last.current = { tone, message };
  const shown = last.current;

  return (
    <div
      role={shown.tone === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        message ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        <div
          className={`mb-4 flex items-start gap-2.5 rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-sm ${
            shown.tone === 'success'
              ? 'border-[var(--color-brand-primary)]/40 bg-[var(--color-brand-primary-container)] text-[var(--color-brand-primary)]'
              : 'border-[var(--color-system-error)]/40 bg-[var(--color-system-error)]/12 text-[var(--color-system-error)]'
          }`}
        >
          {shown.tone === 'success' ? <CheckIcon /> : <AlertIcon />}
          <span className="font-medium">{shown.message}</span>
        </div>
      </div>
    </div>
  );
}

function AlertIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="mt-px shrink-0"
    >
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 5v3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8" cy="11.2" r="0.9" fill="currentColor" />
    </svg>
  );
}

function PasswordInput({ id, value, onChange, invalid, ...rest }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
        className={`${INPUT_BASE} pr-11 ${invalid ? INPUT_ERR : INPUT_OK}`}
        {...rest}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
        aria-pressed={visible}
        className="absolute bottom-0 right-1.5 flex h-11 w-9 items-center justify-center text-[var(--color-text-tertiary)] transition-colors hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:text-[var(--color-brand-primary)]"
      >
        <EyeIcon off={visible} />
      </button>
    </div>
  );
}

// Thanh đánh giá độ mạnh mật khẩu: chỉ mở ra khi bắt đầu gõ, các đoạn đổi màu mượt
function StrengthMeter({ password }) {
  const score = getStrength(password);
  const hasValue = password.length > 0;

  return (
    <div
      aria-live="polite"
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        hasValue ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="flex flex-1 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  i < score ? STRENGTH_COLOR[score] : 'bg-[var(--color-fill-tertiary)]'
                }`}
              />
            ))}
          </div>
          <span className="w-20 text-right text-xs text-[var(--color-text-secondary)]">
            {STRENGTH_LABEL[score]}
          </span>
        </div>
      </div>
    </div>
  );
}

function EyeIcon({ off }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}