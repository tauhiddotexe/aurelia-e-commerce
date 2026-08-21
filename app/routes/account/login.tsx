import {useState} from 'react';
import {Link, type MetaFunction} from 'react-router';
import {useForm} from 'react-hook-form';
import {z} from 'zod';
import {ScrollReveal} from '~/components/editorial/ScrollReveal';
import {SITE_NAME} from '~/lib/constants';

export const meta: MetaFunction = () => [
  {title: `Sign In — ${SITE_NAME}`},
  {name: 'description', content: 'Sign in to your Aurelia Atelier account.'},
];

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<LoginFormValues>({
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(data: LoginFormValues) {
    const validation = loginSchema.safeParse(data);
    if (!validation.success) {
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/account/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setServerError(result?.message || 'Invalid email or password. Please try again.');
        return;
      }

      window.location.href = '/account';
    } catch {
      setServerError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="flex min-h-[80dvh] items-center justify-center px-6 py-16">
      <ScrollReveal>
        <div className="w-full max-w-md">
          <div className="border border-border bg-white p-8 md:p-10">
            <div className="mb-8 text-center">
              <Link to="/" className="font-display text-2xl font-medium tracking-tight text-ink">
                {SITE_NAME}
              </Link>
              <h1 className="mt-6 font-display text-3xl font-medium tracking-tight text-ink">
                Sign In
              </h1>
              <p className="mt-2 text-sm text-graphite">
                Welcome back. Enter your details below.
              </p>
            </div>

            {serverError && (
              <div className="mb-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-graphite"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  autoFocus
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address',
                    },
                  })}
                  className={`w-full border bg-transparent px-4 py-3 text-sm text-ink placeholder-graphite/50 transition-colors focus:outline-none ${
                    errors.email ? 'border-red-400 focus:border-red-500' : 'border-border focus:border-brass'
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-graphite"
                >
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 8,
                      message: 'Password must be at least 8 characters',
                    },
                  })}
                  className={`w-full border bg-transparent px-4 py-3 text-sm text-ink placeholder-graphite/50 transition-colors focus:outline-none ${
                    errors.password ? 'border-red-400 focus:border-red-500' : 'border-border focus:border-brass'
                  }`}
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="mt-1.5 text-xs text-red-600">{errors.password.message}</p>
                )}
              </div>

              <div className="flex items-center justify-end">
                <Link
                  to="/account/forgot-password"
                  className="text-xs font-medium text-graphite underline underline-offset-2 transition-colors hover:text-brass"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brass py-3 text-sm font-medium text-white transition-colors hover:bg-brass-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="mt-8 border-t border-border pt-6 text-center">
              <p className="text-sm text-graphite">
                Don't have an account?{' '}
                <Link
                  to="/account/create"
                  className="font-medium text-brass underline underline-offset-2 transition-colors hover:text-brass-dark"
                >
                  Create account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
