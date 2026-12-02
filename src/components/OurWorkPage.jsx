import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import assets from '../assets/assets';

const INTERESTS = [
  { id: 'junior-ecologist', label: 'Junior Ecologist workshops for kids' },
  { id: 'digital-storytelling', label: 'Digital storytelling & nature tech' },
  { id: 'community-events', label: 'Community events & garden days' },
];

const OurWorkPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', website: '' });
  const [interests, setInterests] = useState(['junior-ecologist']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const toggleInterest = (id) =>
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    // Hidden "website" field: real people leave it empty, simple bots fill it in.
    if (formData.website) {
      setSubmitStatus('success');
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'waitlist_submissions'), {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        interests,
        source: 'our-work-newsletter',
        submittedAt: serverTimestamp(),
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', website: '' });
    } catch (error) {
      console.error('Firebase write execution failed:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full p-2.5 sm:p-3 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs sm:text-sm text-stone-900 dark:text-stone-100';
  const labelClass =
    'block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-secondary dark:text-primary mb-1.5';

  return (
    <div className='min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 lg:px-8 w-full overflow-x-hidden'>
      <section className='max-w-4xl mx-auto mb-12 border-b border-stone-200 dark:border-stone-800 pb-12 w-full'>
        <Link
          to='/'
          className='text-xs font-semibold uppercase tracking-wider text-secondary dark:text-primary hover:underline mb-4 inline-block'
        >
          &larr; Back to Platform Overview
        </Link>

        <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-tertiary tracking-tight mb-6 font-extrabold leading-tight'>
          Behind the Software: Bridging Tech & Archive Curation
        </h1>

        <div className='space-y-6 text-secondary dark:text-stone-300 leading-relaxed text-sm sm:text-base md:text-lg w-full'>
          <p>
            Every narrative branch engineered inside Wild Byte is built directly
            upon primary and secondary sources, such as natural history and
            wildlife archives. By transforming historical data footprints into
            immersive, choice driven journeys, we empower users to interact with
            authentic scientific history.
          </p>
          <p>
            Our software frameworks go beyond simple nature gamification. By
            applying rigorous historical research methodologies to environmental
            education, we challenge players to decode primary field records,
            analyze ecological shifts across time, and solve historical
            environmental mysteries. This cross disciplinary approach adds
            structural validity to our platforms, turning data curation into
            profound connections to the natural world.
          </p>
        </div>
      </section>

      <section className='max-w-4xl mx-auto mb-16 w-full'>
        <div className='bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 sm:p-6 md:p-8 rounded-2xl shadow-xl shadow-secondary/5 w-full'>
          <header className='mb-6 w-full'>
            <span className='text-[10px] sm:text-xs font-bold uppercase tracking-widest text-secondary dark:text-primary bg-primary/10 dark:bg-primary/20 px-3 py-1 rounded-full inline-block'>
              Dashboard Prototype Preview
            </span>
            <h2 className='text-lg sm:text-xl md:text-2xl font-black text-tertiary dark:text-stone-100 mt-3'>
              The Wild Byte Curation Engine
            </h2>
            <p className='text-xs sm:text-sm text-secondary dark:text-stone-300 mt-1.5 leading-relaxed'>
              A look at our software interface framework designed to synthesize
              archival history with content management tools. This pipeline
              enables historical wildlife records such as vintage photographs,
              species catalogs, and data logs to be categorized, contextualized
              with localized descriptions, and updated dynamically to empower
              choicedriven narratives.
            </p>
          </header>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 bg-stone-100 dark:bg-stone-950 p-3 sm:p-4 rounded-xl border border-stone-200 dark:border-stone-800 w-full'>
            <div className='overflow-hidden rounded-lg shadow-md border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 w-full'>
              <img
                src={assets.prototype1}
                alt='Wild Byte dashboard archive thumbnail upload and title metadata fields'
                className='w-full h-auto object-cover hover:scale-[1.01] transition-transform duration-300'
              />
            </div>

            <div className='overflow-hidden rounded-lg shadow-md border border-stone-300 dark:border-stone-800 bg-white dark:bg-stone-900 w-full'>
              <img
                src={assets.prototype2}
                alt='Wild Byte blog description custom rich text markdown editor with AI generation node module'
                className='w-full h-auto object-cover hover:scale-[1.01] transition-transform duration-300'
              />
            </div>
          </div>

          <footer className='mt-4 text-center w-full'>
            <p className='text-[10px] sm:text-[12px] text-stone-500 dark:text-stone-400 italic'>
              Interface prototypes illustrating full-stack data modeling for
              historical conservation storytelling platforms.
            </p>
          </footer>
        </div>
      </section>

      <section
        id='stay-in-touch'
        className='max-w-xl mx-auto bg-light dark:bg-stone-900 border border-tertiary dark:border-stone-800 p-5 sm:p-8 md:p-10 rounded-2xl shadow-xl mb-32 transition-colors w-full'
      >
        <header className='mb-6 border-b border-stone-200 dark:border-stone-800 pb-4 w-full'>
          <span className='text-[10px] sm:text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-secondary dark:bg-primary text-white dark:text-tertiary inline-block'>
            🌿 Join the Wild Byte Community
          </span>
          <h2 className='text-xl sm:text-2xl font-black text-tertiary dark:text-stone-100 mt-3'>
            Stay in the loop
          </h2>
          <p className='text-xs sm:text-sm text-secondary dark:text-stone-300 mt-1.5 leading-relaxed'>
            Hear first about new Junior Ecologist cohorts, community events, and
            early looks at what we are building. Free, and you can unsubscribe
            anytime.
          </p>
        </header>

        {submitStatus === 'success' ? (
          <div
            className='p-4 bg-secondary dark:bg-primary border border-transparent text-white dark:text-tertiary rounded-xl text-center w-full'
            role='status'
          >
            <h3 className='font-bold text-lg mb-1'>You’re on the list!</h3>
            <p className='text-sm'>
              Thank you for joining Wild Byte. We will be in touch with news
              from the garden.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className='flex flex-col gap-4 sm:gap-5 w-full'>
            {submitStatus === 'error' && (
              <div
                className='p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-lg text-sm w-full'
                role='alert'
              >
                We couldn’t save your sign-up. Please check your connection and
                try again.
              </div>
            )}

            <div className='w-full'>
              <label htmlFor='nl-name' className={labelClass}>
                Name
              </label>
              <input
                id='nl-name'
                type='text'
                required
                maxLength={80}
                autoComplete='name'
                value={formData.name}
                className={inputClass}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className='w-full'>
              <label htmlFor='nl-email' className={labelClass}>
                Email Address
              </label>
              <input
                id='nl-email'
                type='email'
                required
                maxLength={120}
                autoComplete='email'
                value={formData.email}
                className={inputClass}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Honeypot: hidden from people and screen readers */}
            <div className='absolute -left-[9999px]' aria-hidden='true'>
              <label htmlFor='nl-website'>Website</label>
              <input
                id='nl-website'
                type='text'
                tabIndex={-1}
                autoComplete='off'
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>

            <fieldset className='w-full'>
              <legend className={labelClass}>I’m interested in</legend>
              <div className='flex flex-col gap-2'>
                {INTERESTS.map((item) => (
                  <label
                    key={item.id}
                    className='flex items-center gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-200 cursor-pointer'
                  >
                    <input
                      type='checkbox'
                      checked={interests.includes(item.id)}
                      onChange={() => toggleInterest(item.id)}
                      className='h-4 w-4 accent-[#4a5638]'
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <button
              type='submit'
              disabled={isSubmitting}
              className='w-full py-2.5 sm:py-3 bg-secondary hover:bg-tertiary dark:bg-primary dark:text-tertiary dark:hover:bg-light text-white font-extrabold rounded-xl transition-all shadow-md text-xs sm:text-sm mt-2 cursor-pointer touch-manipulation disabled:opacity-60'
            >
              {isSubmitting ? 'Signing you up...' : 'Join the List'}
            </button>

            <p className='text-[11px] text-stone-500 dark:text-stone-400 text-center'>
              We only use your email to send Wild Byte updates. See our{' '}
              <Link to='/privacy' className='underline'>
                privacy policy
              </Link>
              .
            </p>
          </form>
        )}
      </section>
    </div>
  );
};

export default OurWorkPage;