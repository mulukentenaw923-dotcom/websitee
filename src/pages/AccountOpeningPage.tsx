import { useState } from 'react';
import {
  CheckCircle2,
  Upload,
  User,
  FileText,
  Briefcase,
  Send,
  AlertCircle,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { accountTypes, branches as branchList } from '@/data/mockData';
import { supabase } from '@/lib/supabase';

export function AccountOpeningPage() {
  const { t } = useI18n();
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    full_name: '',
    dob: '',
    gender: '',
    phone: '',
    email: '',
    national_id: '',
    address: '',
    account_type: '',
    branch: '',
    occupation: '',
    employer: '',
    monthly_income: '',
    terms: false,
  });

  const update = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const generateRef = () =>
    'AB-' + Date.now().toString().slice(-8) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.terms) {
      setError(t.account.terms);
      return;
    }

    setLoading(true);
    const ref = generateRef();
    setRefNumber(ref);

    try {
      const { error: dbError } = await supabase.from('account_applications').insert({
        full_name: form.full_name,
        date_of_birth: form.dob,
        gender: form.gender,
        phone_number: form.phone,
        email: form.email,
        national_id: form.national_id,
        address: form.address,
        account_type: form.account_type,
        preferred_branch: form.branch,
        occupation: form.occupation,
        employer: form.employer,
        monthly_income: form.monthly_income ? Number(form.monthly_income) : null,
        reference_number: ref,
        status: 'pending',
      });

      if (dbError) throw dbError;
      setSubmitted(true);
    } catch (err) {
      setError(
        'Unable to submit application. Please try again. ' +
          (err instanceof Error ? err.message : '')
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center py-16">
        <div className="container-page">
          <div className="mx-auto max-w-lg text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-bank-100">
              <CheckCircle2 className="h-10 w-10 text-bank-600" />
            </div>
            <h2 className="text-2xl font-bold text-ink-900">{t.account.success}</h2>
            <div className="mt-6 rounded-2xl border border-bank-200 bg-bank-50 p-6">
              <p className="text-sm text-ink-600">{t.account.refNumber}:</p>
              <p className="mt-2 text-2xl font-extrabold tracking-wider text-bank-700">
                {refNumber}
              </p>
            </div>
            <p className="mt-4 text-sm text-ink-500">{t.account.refNote}</p>
            <button
              onClick={() => {
                setSubmitted(false);
                setForm({
                  full_name: '', dob: '', gender: '', phone: '', email: '', national_id: '',
                  address: '', account_type: '', branch: '', occupation: '', employer: '',
                  monthly_income: '', terms: false,
                });
              }}
              className="btn-primary mt-8"
            >
              {t.account.another}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <section className="gradient-bank py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{t.account.title}</h1>
            <p className="mt-4 text-lg text-bank-100">{t.account.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
                    <User className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{t.account.personalInfo}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-field">{t.account.fullName} *</label>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) => update('full_name', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.dob} *</label>
                    <input
                      type="date"
                      required
                      value={form.dob}
                      onChange={(e) => update('dob', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.gender} *</label>
                    <select
                      required
                      value={form.gender}
                      onChange={(e) => update('gender', e.target.value)}
                      className="input-field"
                    >
                      <option value="">--</option>
                      <option value="male">{t.account.male}</option>
                      <option value="female">{t.account.female}</option>
                    </select>
                  </div>
                  <div>
                    <label className="label-field">{t.account.phone} *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="input-field"
                      placeholder="+251 9xx xxx xxx"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.email}</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.nationalId} *</label>
                    <input
                      type="text"
                      required
                      value={form.national_id}
                      onChange={(e) => update('national_id', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label-field">{t.account.address} *</label>
                    <textarea
                      required
                      value={form.address}
                      onChange={(e) => update('address', e.target.value)}
                      className="input-field"
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Account Info */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{t.account.accountInfo}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-field">{t.account.accountType} *</label>
                    <select
                      required
                      value={form.account_type}
                      onChange={(e) => update('account_type', e.target.value)}
                      className="input-field"
                    >
                      <option value="">{t.account.selectType}</option>
                      {accountTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label-field">{t.account.branch} *</label>
                    <select
                      required
                      value={form.branch}
                      onChange={(e) => update('branch', e.target.value)}
                      className="input-field"
                    >
                      <option value="">{t.account.selectBranch}</option>
                      {branchList
                        .filter((b) => b.type === 'branch')
                        .map((b) => (
                          <option key={b.id} value={b.name}>{b.name} — {b.city}</option>
                        ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Employment */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{t.account.employment}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="label-field">{t.account.occupation}</label>
                    <input
                      type="text"
                      value={form.occupation}
                      onChange={(e) => update('occupation', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.employer}</label>
                    <input
                      type="text"
                      value={form.employer}
                      onChange={(e) => update('employer', e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="label-field">{t.account.monthlyIncome}</label>
                    <input
                      type="number"
                      value={form.monthly_income}
                      onChange={(e) => update('monthly_income', e.target.value)}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <h3 className="mb-6 text-lg font-bold text-ink-900">{t.account.documents}</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-field">{t.account.uploadId}</label>
                    <div className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-200 px-4 py-8 text-sm text-ink-500 transition-colors hover:border-bank-400 hover:bg-bank-50">
                      <Upload className="h-5 w-5" />
                      Click to upload
                    </div>
                  </div>
                  <div>
                    <label className="label-field">{t.account.uploadPhoto}</label>
                    <div className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-200 px-4 py-8 text-sm text-ink-500 transition-colors hover:border-bank-400 hover:bg-bank-50">
                      <Upload className="h-5 w-5" />
                      Click to upload
                    </div>
                  </div>
                </div>
              </div>

              {/* Terms */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.terms}
                    onChange={(e) => update('terms', e.target.checked)}
                    className="mt-0.5 h-5 w-5 rounded accent-bank-600"
                  />
                  <span className="text-sm text-ink-700">{t.account.terms}</span>
                </label>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    {t.common.loading}
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {t.account.submit}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
