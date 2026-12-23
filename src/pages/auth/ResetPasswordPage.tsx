import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { BrandMark } from '../../components/common/BrandMark';
import { authService } from '../../services/authService';

interface ResetValues {
  password: string;
  confirmPassword: string;
}

export const ResetPasswordPage: React.FC = () => {
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetValues>({ defaultValues: { password: '', confirmPassword: '' } });

  const pw = watch('password');

  const onSubmit = async (data: ResetValues) => {
    const res = await authService.resetPassword(data.password);
    if (res.success) setDone(true);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <BrandMark />
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          Reset your password
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Choose a new password for your JobPilot account.
        </p>

        {done ? (
          <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-medium">Password updated (demo)</p>
                <p className="mt-1 text-xs">You can now sign in with your updated credentials.</p>
                <Link
                  to="/login"
                  className="mt-3 inline-block rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700"
                >
                  Return to Sign in
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="rp-password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                New password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="rp-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Minimum 8 characters"
                  {...register('password', {
                    required: 'New password is required.',
                    minLength: { value: 8, message: 'Password must be at least 8 characters.' },
                  })}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 pr-10 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="rp-confirm" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Confirm new password
              </label>
              <input
                id="rp-confirm"
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter new password"
                {...register('confirmPassword', {
                  required: 'Please confirm your password.',
                  validate: (v) => v === pw || 'Passwords do not match.',
                })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.confirmPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Update password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
