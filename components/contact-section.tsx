// 'use client'

// import { motion } from 'framer-motion'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { useState } from 'react'
// import { Mail, Phone, MapPin, Send } from 'lucide-react'
// import AnimatedCard from './animated-card'

// export default function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     message: '',
//   })

//   const contactMethods = [
//     {
//       icon: Mail,
//       title: 'Email',
//       content: 'hello@hopeimpact.org',
//       link: 'mailto:hello@hopeimpact.org',
//     },
//     {
//       icon: Phone,
//       title: 'Phone',
//       content: '+1 (555) 123-4567',
//       link: 'tel:+15551234567',
//     },
//     {
//       icon: MapPin,
//       title: 'Address',
//       content: '123 Charity Street, New York, NY 10001',
//       link: '#',
//     },
//   ]

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target
//     setFormData(prev => ({ ...prev, [name]: value }))
//   }

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()
//     // Handle form submission
//     console.log('Form submitted:', formData)
//   }

//   const container = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.3,
//       },
//     },
//   }

//   return (
//     <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: false }}
//           className="mb-16 text-center"
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
//             Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Touch</span>
//           </h2>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Have questions? We&apos;d love to hear from you. Reach out to us anytime.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: false }}
//             transition={{ duration: 0.6 }}
//           >
//             <AnimatedCard className="p-8 h-full">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-foreground mb-2">
//                     Full Name
//                   </label>
//                   <motion.div
//                     whileFocus={{ scale: 1.02 }}
//                   >
//                     <Input
//                       type="text"
//                       name="name"
//                       placeholder="Your name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                       className="h-10"
//                     />
//                   </motion.div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-foreground mb-2">
//                     Email
//                   </label>
//                   <motion.div
//                     whileFocus={{ scale: 1.02 }}
//                   >
//                     <Input
//                       type="email"
//                       name="email"
//                       placeholder="your@email.com"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                       className="h-10"
//                     />
//                   </motion.div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-semibold text-foreground mb-2">
//                     Message
//                   </label>
//                   <motion.textarea
//                     name="message"
//                     placeholder="Your message..."
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                     className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-32 resize-none"
//                   />
//                 </div>

//                 <motion.div
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <Button className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
//                     <Send className="w-4 h-4 mr-2" />
//                     Send Message
//                   </Button>
//                 </motion.div>
//               </form>
//             </AnimatedCard>
//           </motion.div>

//           {/* Contact Methods */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: false }}
//             transition={{ duration: 0.6 }}
//             className="space-y-6"
//           >
//             <motion.div
//               variants={container}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: false }}
//               className="space-y-6"
//             >
//               {contactMethods.map((method, i) => {
//                 const Icon = method.icon
//                 return (
//                   <AnimatedCard key={i} delay={i * 0.2}>
//                     <a href={method.link} className="block p-6">
//                       <motion.div
//                         whileHover={{ scale: 1.1, rotate: 5 }}
//                         className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4"
//                       >
//                         <Icon className="w-6 h-6 text-white" />
//                       </motion.div>
//                       <h3 className="font-bold text-foreground mb-1">{method.title}</h3>
//                       <p className="text-muted-foreground text-sm">{method.content}</p>
//                     </a>
//                   </AnimatedCard>
//                 )
//               })}
//             </motion.div>

//             {/* Office Hours */}
//             <AnimatedCard delay={0.6} className="p-6 bg-gradient-to-br from-primary/5 to-accent/5">
//               <h3 className="font-bold text-foreground mb-4">Office Hours</h3>
//               <div className="space-y-2 text-sm text-muted-foreground">
//                 <p><span className="font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
//                 <p><span className="font-semibold">Saturday:</span> 10:00 AM - 4:00 PM</p>
//                 <p><span className="font-semibold">Sunday:</span> Closed</p>
//               </div>
//             </AnimatedCard>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState, useRef } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import AnimatedCard from './animated-card';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    senderEmail: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const submittedAt = useRef<number>(Date.now());

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      content: 'hello@hopeimpact.org',
      link: 'mailto:hello@hopeimpact.org',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      title: 'Address',
      content: '123 Charity Street, New York, NY 10001',
      link: '#',
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFocus = () => {
    submittedAt.current = Date.now();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderEmail: formData.senderEmail,
          subject: formData.subject,
          message: formData.message,
          honeypot:
            (
              document.getElementById(
                'website',
              ) as HTMLInputElement
            )?.value ?? '',
          submittedAt: submittedAt.current,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong.');
        setStatus('error');
      } else {
        setStatus('success');
        setFormData({
          senderEmail: '',
          subject: '',
          message: '',
        });
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
      setStatus('error');
    }
  };

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-card"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Touch
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you.
            Reach out to us anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedCard className="p-8 h-full">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-12 gap-4 text-center"
                >
                  <CheckCircle className="w-14 h-14 text-primary" />
                  <h2 className="text-2xl font-bold text-foreground">
                    Message Sent!
                  </h2>
                  <p className="text-muted-foreground max-w-sm">
                    Thanks for reaching out. We'll get back
                    to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-4 text-sm text-primary underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  {/* Honeypot */}
                  <input
                    id="website"
                    name="website"
                    type="text"
                    autoComplete="off"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="absolute -left-[9999px] opacity-0 pointer-events-none"
                  />

                  {/* Sender Email */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Your Email
                    </label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                    >
                      <Input
                        type="email"
                        name="senderEmail"
                        placeholder="you@example.com"
                        value={formData.senderEmail}
                        onChange={handleChange}
                        onFocus={handleFocus}
                        required
                        className="h-10"
                      />
                    </motion.div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Subject
                    </label>
                    <motion.div
                      whileFocus={{ scale: 1.02 }}
                    >
                      <Input
                        type="text"
                        name="subject"
                        placeholder="What's this about?"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="h-10"
                      />
                    </motion.div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <motion.textarea
                      name="message"
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-32 resize-none"
                    />
                  </div>

                  {/* Error */}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      {errorMsg}
                    </motion.div>
                  )}

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full h-10 bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-primary-foreground font-semibold"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              )}
            </AnimatedCard>
          </motion.div>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="space-y-6"
            >
              {contactMethods.map((method, i) => {
                const Icon = method.icon;
                return (
                  <AnimatedCard key={i} delay={i * 0.2}>
                    <a
                      href={method.link}
                      className="block p-6"
                    >
                      <motion.div
                        whileHover={{
                          scale: 1.1,
                          rotate: 5,
                        }}
                        className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4"
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <h3 className="font-bold text-foreground mb-1">
                        {method.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {method.content}
                      </p>
                    </a>
                  </AnimatedCard>
                );
              })}
            </motion.div>

            {/* Office Hours */}
            <AnimatedCard
              delay={0.6}
              className="p-6 bg-gradient-to-br from-primary/5 to-accent/5"
            >
              <h3 className="font-bold text-foreground mb-4">
                Office Hours
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold">
                    Monday - Friday:
                  </span>{' '}
                  9:00 AM - 6:00 PM
                </p>
                <p>
                  <span className="font-semibold">
                    Saturday:
                  </span>{' '}
                  10:00 AM - 4:00 PM
                </p>
                <p>
                  <span className="font-semibold">
                    Sunday:
                  </span>{' '}
                  Closed
                </p>
              </div>
            </AnimatedCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
