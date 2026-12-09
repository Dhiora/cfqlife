import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Phone, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { clinic } from '@/data/clinic'
import { getTherapy, therapies } from '@/data/therapies'
import { sendEnquiry } from '@/lib/enquiry'
import { trackEvent } from '@/lib/analytics'
import { googleForm, googleFormEnabled, submitGoogleForm } from '@/data/googleForm'

// One form for booking an appointment/therapy AND general questions.
// Used on the Contact page and at the bottom of the Home page.

const CONSULT = 'consultation'
const PRICES = 'prices'
const QUESTION = 'question'

const topicLabel = (value) =>
  ({
    [CONSULT]: 'Book an appointment (not sure which therapy)',
    [PRICES]: 'Prices & packages',
    [QUESTION]: 'General question',
  })[value] ?? getTherapy(value)?.name

const isBookingTopic = (topic) => topic !== PRICES && topic !== QUESTION

const schema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your name'),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\s-]{8,}$/, 'Please enter a valid phone number'),
    email: z.union([z.literal(''), z.email('Please enter a valid email address')]),
    topic: z.string().min(1, 'Please choose an option'),
    date: z.string(),
    time: z.string(),
    firstVisit: z.string(),
    heardFrom: z.string(),
    message: z.string().trim().max(1000, 'Please keep your message under 1000 characters'),
  })
  .superRefine((data, ctx) => {
    if (!isBookingTopic(data.topic) && data.message.length < 5) {
      ctx.addIssue({
        code: 'custom',
        path: ['message'],
        message: 'Please tell us how we can help',
      })
    }
  })

const today = () => new Date().toISOString().slice(0, 10)

const defaults = (initialTherapy) => ({
  name: '',
  phone: '',
  email: '',
  topic: getTherapy(initialTherapy) ? initialTherapy : CONSULT,
  date: '',
  time: 'Morning',
  firstVisit: 'Yes',
  heardFrom: '',
  message: '',
})

function ContactForm({ initialTherapy = '', title = 'Book an appointment or ask a question' }) {
  const [status, setStatus] = useState(null) // null | 'google' | 'whatsapp' | 'email' | 'none'
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaults(initialTherapy),
  })

  const topic = useWatch({ control: form.control, name: 'topic' })
  const isBooking = isBookingTopic(topic)

  const onSubmit = async (values) => {
    const booking = isBookingTopic(values.topic)

    if (googleFormEnabled()) {
      setSending(true)
      setSendError(false)
      try {
        await submitGoogleForm({
          name: values.name,
          phone: values.phone,
          email: values.email,
          help: topicLabel(values.topic),
          date: booking ? values.date : '',
          firstVisit: booking ? values.firstVisit : '',
          heardFrom: values.heardFrom,
          additional: [booking && `Preferred time: ${values.time}`, values.message]
            .filter(Boolean)
            .join('\n'),
        })
        trackEvent('generate_lead', {
          form: booking ? 'appointment' : 'enquiry',
          topic: topicLabel(values.topic),
        })
        setStatus('google')
      } catch {
        setSendError(true)
      } finally {
        setSending(false)
      }
      return
    }

    setStatus(
      sendEnquiry(
        booking ? `Appointment request — ${clinic.name}` : `Enquiry — ${clinic.name}`,
        [
          `Name: ${values.name}`,
          `Phone: ${values.phone}`,
          values.email && `Email: ${values.email}`,
          `Regarding: ${topicLabel(values.topic)}`,
          booking && values.date && `Preferred date: ${values.date}`,
          booking && `Preferred time: ${values.time}`,
          booking && `First visit: ${values.firstVisit}`,
          values.heardFrom && `Heard about us: ${values.heardFrom}`,
          values.message && `Message: ${values.message}`,
        ],
      ),
    )
  }

  if (status) {
    const firstName = form.getValues('name').split(' ')[0]
    const app = status === 'whatsapp' ? 'WhatsApp' : 'your email app'
    return (
      <div className="rounded-xl border border-border bg-card p-8 flex flex-col items-start gap-4">
        <span className="w-12 h-12 rounded-full bg-secondary text-light-secondary flex items-center justify-center">
          {status === 'none' ? <Phone className="h-5 w-5" /> : <Check className="h-5 w-5" />}
        </span>
        <h3 className="font-headline text-headline-md text-foreground">
          {status === 'none' ? 'Please call us' : `Thank you, ${firstName}`}
        </h3>
        <p className="font-body text-body-md text-muted-foreground">
          {status === 'none'
            ? `Online requests are not connected yet. Please call us on ${clinic.phone}.`
            : status === 'google'
            ? `We have received your ${isBooking ? 'appointment request' : 'message'}. Our team will ${isBooking ? 'call you to confirm a date and time' : 'reply soon'}.`
            : `Your ${isBooking ? 'appointment request' : 'message'} is ready in ${app}. Press send and our team will ${isBooking ? 'call you to confirm a date and time' : 'reply soon'}.`}
        </p>
        <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto">
          {status !== 'google' && (
            <Button variant="outline" onClick={() => setStatus(null)}>
              Edit request
            </Button>
          )}
          <Button
            variant={status === 'google' ? 'default' : 'ghost'}
            onClick={() => {
              form.reset(defaults(''))
              setStatus(null)
            }}
          >
            <Plus className="h-4 w-4" />
            New request
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-xl border border-border bg-card p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-5"
      >
        {title && (
          <h3 className="sm:col-span-2 font-headline text-headline-sm text-foreground">{title}</h3>
        )}

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full name *</FormLabel>
              <FormControl>
                <Input autoComplete="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone / WhatsApp *</FormLabel>
              <FormControl>
                <Input type="tel" inputMode="tel" autoComplete="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>How can we help? *</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-80">
                  <SelectItem value={CONSULT}>{topicLabel(CONSULT)}</SelectItem>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Book a therapy</SelectLabel>
                    {therapies.map((t) => (
                      <SelectItem key={t.slug} value={t.slug}>
                        {t.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Other</SelectLabel>
                    <SelectItem value={PRICES}>{topicLabel(PRICES)}</SelectItem>
                    <SelectItem value={QUESTION}>{topicLabel(QUESTION)}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {isBooking && (
          <>
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred date</FormLabel>
                  <FormControl>
                    <Input type="date" min={today()} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred time</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {['Morning', 'Afternoon', 'Evening'].map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="firstVisit"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Is this your first visit?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex gap-6 pt-1"
                    >
                      {['Yes', 'No'].map((opt) => (
                        <label
                          key={opt}
                          className="inline-flex items-center gap-2 font-body text-body-md cursor-pointer"
                        >
                          <RadioGroupItem value={opt} />
                          {opt}
                        </label>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}

        <FormField
          control={form.control}
          name="heardFrom"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>How did you hear about us?</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {googleForm.heardFromOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>{isBooking ? 'Additional appointment questions' : 'Your message *'}</FormLabel>
              <FormControl>
                <Textarea
                  rows={4}
                  placeholder={
                    isBooking
                      ? 'Health concerns, current medicines, questions…'
                      : 'How can we help?'
                  }
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="sm:col-span-2 flex flex-col gap-3">
          {sendError && (
            <p role="alert" className="font-body text-body-sm text-destructive">
              Submission failed — your request was not received. Please try again, or call us
              on {clinic.phone}.
            </p>
          )}
          <Button type="submit" size="lg" className="w-full sm:w-auto sm:self-start" disabled={sending}>
            {sending ? 'Sending…' : isBooking ? 'Request appointment' : 'Send message'}
          </Button>
        </div>
      </form>
    </Form>
  )
}

export default ContactForm
