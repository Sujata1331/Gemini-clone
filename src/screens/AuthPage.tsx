import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { COUNTRIES } from '../data/countries'
import { useAuthStore } from '../stores/auth'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

const phoneSchema = z.object({
  country: z.string().min(1, 'Select a country'),
  phone: z.string().regex(/^[0-9]{6,15}$/g, 'Enter a valid phone number')
})

type PhoneForm = z.infer<typeof phoneSchema>

const otpSchema = z.object({ otp: z.string().length(6, '6-digit code') })
type OtpForm = z.infer<typeof otpSchema>

export default function AuthPage() {
  const { setOtp, otpCode, signIn } = useAuthStore()
  const [sending, setSending] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const navigate = useNavigate()

  const phoneForm = useForm<PhoneForm>({ resolver: zodResolver(phoneSchema), defaultValues: { country: 'US', phone: '' } })
  const otpForm = useForm<OtpForm>({ resolver: zodResolver(otpSchema), defaultValues: { otp: '' } })

  function buildE164(values: PhoneForm) {
    const dial = COUNTRIES.find(c => c.code === values.country)!.dial
    return `${dial}${values.phone}`
  }

  async function onSend(values: PhoneForm) {
    const full = buildE164(values)
    setSending(true)
    await new Promise(r => setTimeout(r, 800))
    const code = Math.floor(100000 + Math.random() * 900000).toString()
    setOtp(code)
    toast.success(`Mock OTP sent to ${full}`, { description: `Code: ${code}` })
    setSending(false)
  }

  async function onVerify(values: OtpForm) {
    setVerifying(true)
    await new Promise(r => setTimeout(r, 500))
    if (values.otp !== otpCode) {
      toast.error('Invalid OTP')
      setVerifying(false)
      return
    }
    const phoneValues = phoneForm.getValues()
    const full = buildE164(phoneValues)
    signIn({ phoneE164: full })
    toast.success('Signed in')
    setVerifying(false)
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Authentication</h1>

      <form onSubmit={phoneForm.handleSubmit(onSend)} className="flex flex-wrap gap-3 items-end">
        <label className="flex flex-col text-sm">
          <span className="mb-1">Country</span>
          <select className="border rounded px-2 py-1 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600" {...phoneForm.register('country')}>
            {COUNTRIES.map(c => (
              <option key={c.code} value={c.code}>{c.name} ({c.dial})</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col text-sm">
          <span className="mb-1">Phone</span>
          <input className="border rounded px-2 py-1 bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600 placeholder:text-gray-400 dark:placeholder:text-gray-400" placeholder="1234567890" {...phoneForm.register('phone')} />
        </label>
        <button disabled={sending} className="border rounded px-3 py-2 disabled:opacity-50">{sending ? 'Sending…' : 'Send OTP'}</button>
      </form>
      {phoneForm.formState.errors.phone && <p className="text-red-500 text-sm">{phoneForm.formState.errors.phone.message}</p>}

      <form onSubmit={otpForm.handleSubmit(onVerify)} className="flex items-end gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1">Enter OTP</span>
          <input className="border rounded px-2 py-1 tracking-widest" maxLength={6} {...otpForm.register('otp')} />
        </label>
        <button disabled={verifying} className="border rounded px-3 py-2 disabled:opacity-50">{verifying ? 'Verifying…' : 'Verify'}</button>
      </form>
    </div>
  )
}


