'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Flag, Link, X } from 'lucide-react';
import { Button, Field, FileDrop, Icon, IconButton, Input, Textarea } from '@/components/ui';
import { useLang } from '@/lib/useLang';
import './claim.css';
import '@/app/ui.css';

// "Lapor berita tular" form, shown as a pop-up on every page.
// Any link pointing to CLAIM_HREF (header, menu, banner, footer) opens it instead of navigating.
// There is no backend yet: `sendReport` only simulates a request. Replace it with a call to an API route later,
// then set DEMO to false so the confirmation stops saying that nothing was sent.

const DEMO = true;

export const CLAIM_HREF = '/submit-claim/';

const MAX_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED = ['image/jpeg', 'image/png', 'application/pdf'];
const EMPTY = { message: '', source: '', email: '', name: '' };

// Only these two are required, in the order they appear
const FIELD_ORDER = ['message', 'email'];

function validate(values, t) {
  const errors = {};
  if (!values.email.trim()) errors.email = t('Sila masukkan e-mel anda.', 'Please enter your email.');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = t('Format e-mel tidak sah. Contoh: nama@contoh.com', 'This email address is not valid. Example: name@example.com');
  if (!values.message.trim()) errors.message = t('Sila tampal atau terangkan mesej yang anda terima.', 'Please paste or describe the message you received.');
  return errors;
}

function checkFile(file, t) {
  if (!ACCEPTED.includes(file.type)) return t('Hanya fail jpg, png atau pdf diterima.', 'Only jpg, png or pdf files are accepted.');
  if (file.size > MAX_SIZE) return t('Fail melebihi 10MB. Sila pilih fail yang lebih kecil.', 'The file is larger than 10MB. Please choose a smaller file.');
  return '';
}

// Placeholder for the real submission. Swap with e.g. fetch('/api/claims', { method: 'POST', body: formData }).
function sendReport(_report) {
  return new Promise((resolve) => setTimeout(resolve, 900));
}

export default function ClaimForm() {
  const { t, href } = useLang();
  const formHref = href(CLAIM_HREF);
  const dialogRef = useRef(null);
  const pressedOnBackdrop = useRef(false);
  const prefilled = useRef(''); // the message put in from a search, so a new search may replace it
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setFile(null);
    setFileError('');
    setStatus('idle');
  };

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    if (status === 'sent') reset();
    dialog.showModal();
    dialog.focus(); // focus the dialog itself, so the close button doesn't open with a focus ring
  };

  const close = () => dialogRef.current?.close();

  // Open the form from any "Submit claim" link on the page
  useEffect(() => {
    const onClick = (e) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab or window
      const link = e.target.closest?.(`a[href="${formHref}"]`);
      if (!link) return;
      e.preventDefault();
      open();
      // Coming from a search with no result: start the message with what was searched for
      const text = link.dataset.message?.trim();
      if (!text) return;
      const last = prefilled.current;
      setValues((v) => (!v.message.trim() || v.message === last ? { ...v, message: text } : v));
      prefilled.current = text;
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [status, formHref]);

  // Visiting /submit-claim/ directly (shared link, new tab) opens the form straight away
  useEffect(() => {
    if (location.pathname === formHref) open();
  }, [formHref]);

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const pickFile = (picked) => {
    if (!picked) return;
    const problem = checkFile(picked, t);
    setFileError(problem);
    setFile(problem ? null : picked);
  };

  const removeFile = () => {
    setFile(null);
    setFileError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values, t);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid) {
      dialogRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus('sending');
    await sendReport({ ...values, file });
    setStatus('sent');
    dialogRef.current?.focus(); // the submit button is gone: keep focus in the dialog
  };

  // Close when the dark backdrop is clicked (but not when a text selection drag ends there)
  const onPointerDown = (e) => (pressedOnBackdrop.current = e.target === dialogRef.current);
  const onBackdropClick = (e) => {
    if (pressedOnBackdrop.current && e.target === dialogRef.current) close();
    pressedOnBackdrop.current = false;
  };

  // One text field; Field wires the label, aria-invalid and the error message
  const field = (name, label, props = {}, required = false) => (
    <Field label={label} required={required} optional={!required} error={errors[name]} className="claim-field">
      <Input id={`claim-${name}`} name={name} value={values[name]} onChange={update} {...props} />
    </Field>
  );

  return (
    <div className="ui-scope claim-layer">
    <dialog
      tabIndex={-1}
      ref={dialogRef}
      className="ui-modal claim-modal"
      aria-labelledby={status === 'sent' ? 'claim-done-title' : 'claim-title'}
      aria-describedby={status === 'sent' ? undefined : 'claim-desc'}
      onPointerDown={onPointerDown}
      onClick={onBackdropClick}
    >
      {/* Sent state is a bare confirmation, without the header */}
      {status !== 'sent' && (
        <header className="claim-head">
          <span className="claim-icon" aria-hidden="true">
            <Icon icon={Flag} size="lg" />
          </span>
          <div className="claim-heading">
            <h2 id="claim-title">{t('Lapor berita tular', 'Report a viral claim')}</h2>
            <p id="claim-desc">{t('Hantar berita atau mesej yang meragukan supaya pasukan kami boleh menyemaknya.', 'Send us news or a message you doubt so our team can check it.')}</p>
          </div>
          <IconButton variant="ghost" icon={X} label={t('Tutup borang', 'Close form')} className="claim-close" onClick={close} />
        </header>
      )}

      {status === 'sent' ? (
        <div className="claim-done" role="status">
          <span className="claim-done-icon" aria-hidden="true">
            <Icon icon={Check} size="xl" />
          </span>
          <h3 id="claim-done-title">{DEMO ? t('Borang anda sudah lengkap.', 'Your form is complete.') : t('Laporan anda telah dihantar.', 'Your report has been sent.')}</h3>
          {DEMO ? (
            <p>
              {t('Ini versi demo, jadi laporan anda tidak dihantar. Untuk membuat aduan sebenar, gunakan', 'This is a demo, so your report was not sent. To make a real complaint, use the')}{' '}
              <a href="https://aduan.mcmc.gov.my/#/public/main" target="_blank" rel="noopener noreferrer">{t('Portal Aduan MCMC', 'MCMC Complaints Portal')}</a>.
            </p>
          ) : (
            <p>{t(`Kami akan menghubungi anda di ${values.email.trim()} jika perlu maklumat lanjut.`, `We will contact you at ${values.email.trim()} if we need more information.`)}</p>
          )}
          <div className="claim-next">
            <h4>{DEMO ? t('Apa yang berlaku selepas laporan dihantar', 'What happens after a report is sent') : t('Apa yang berlaku seterusnya', 'What happens next')}</h4>
            <ol>
              <li>{t('Pasukan kami membaca laporan anda.', 'Our team reads your report.')}</li>
              <li>{t('Kami menyemaknya dengan agensi berkaitan.', 'We check it with the relevant agency.')}</li>
              <li>{t('Hasil semakan disiarkan di Sebenarnya.my.', 'The result is published on Sebenarnya.my.')}</li>
            </ol>
          </div>
          <Button variant="outline" onClick={close}>{t('Tutup', 'Close')}</Button>
        </div>
      ) : (
        <form className="claim-form-body" onSubmit={onSubmit} noValidate>
          <div className="claim-scroll">
            <Field label={t('Mesej', 'Message')} required error={errors.message} className="claim-field">
              <Textarea
                id="claim-message"
                name="message"
                rows={3}
                value={values.message}
                onChange={update}
                placeholder={t('Tampal mesej yang anda terima, atau terangkan isinya.', 'Paste the message you received, or describe what it says.')}
                maxLength={3000}
              />
            </Field>

            <Field label={t('Tangkapan skrin', 'Screenshot')} group optional error={fileError} errorLive className="claim-field">
              <FileDrop file={file} onFile={pickFile} onRemove={removeFile} accept=".jpg,.jpeg,.png,.pdf" formats={t('jpg, png, pdf · maks. 10MB', 'jpg, png, pdf · max. 10MB')} />
            </Field>
            <div role="status" className="claim-warning">
              {file && t('Pastikan tiada nombor telefon, kad pengenalan atau maklumat peribadi lain dalam gambar.', 'Make sure the image shows no phone numbers, identity card numbers or other personal information.')}
            </div>

            {field('source', t('Sumber / URL', 'Source / URL'), { type: 'text', icon: Link, placeholder: t('Pautan atau nama kumpulan', 'Link or group name'), maxLength: 500 })}

            <div className="claim-grid">
              {field('email', t('E-mel', 'Email'), { type: 'email', placeholder: t('nama@contoh.com', 'name@example.com'), autoComplete: 'email', inputMode: 'email', maxLength: 160 }, true)}
              {field('name', t('Nama', 'Name'), { type: 'text', placeholder: t('Nama penuh anda', 'Your full name'), autoComplete: 'name', maxLength: 120 })}
            </div>

            <details className="claim-more">
              <summary>
                {t('Saluran aduan lain', 'Other ways to complain')}
                <Icon icon={ChevronDown} />
              </summary>
              <ul>
                <li>{t('Portal Aduan', 'Complaints portal')}: <a href="https://aduan.mcmc.gov.my/#/public/main" target="_blank" rel="noopener noreferrer">aduan.mcmc.gov.my</a></li>
                <li>{t('Talian Aduan', 'Complaints line')}: <a href="tel:1800188030">1800-188-030</a></li>
                <li>{t('Faksimili', 'Fax')}: 03-8688 1880</li>
                <li>WhatsApp: <a href="https://wa.me/60162206262" target="_blank" rel="noopener noreferrer">016-220 6262</a></li>
                <li>{t('E-mel', 'Email')}: <a href="mailto:aduanskmm@mcmc.gov.my">aduanskmm@mcmc.gov.my</a></li>
              </ul>
            </details>

            <p className="claim-privacy">
              {t(
                'E-mel digunakan untuk menghubungi anda tentang laporan ini. Jangan sekali-kali berikan kata laluan anda.',
                'Your email is used to contact you about this report. Never give out your password.',
              )}
            </p>
          </div>

          <div className="claim-foot">
            <Button type="submit" className="claim-submit" disabled={status === 'sending'}>
              {status === 'sending' ? t('Menghantar…', 'Sending…') : t('Hantar laporan', 'Send report')}
            </Button>
          </div>
        </form>
      )}
    </dialog>
    </div>
  );
}
