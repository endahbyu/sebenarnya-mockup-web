'use client';

import { useEffect, useRef, useState } from 'react';
import { stripBase, withBase } from '@/lib/basePath';
import { Check, Flag, Link, X } from 'lucide-react';
import { Button, Field, FileDrop, Icon, IconButton, Input, Textarea } from '@/components/ui';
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
const EMPTY = { name: '', email: '', subject: '', source: '', message: '' };

const FIELD_ORDER = ['name', 'email', 'subject', 'source', 'message'];

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Sila masukkan nama anda.';
  if (!values.email.trim()) errors.email = 'Sila masukkan e-mel anda.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Format e-mel tidak sah. Contoh: nama@contoh.com';
  if (!values.subject.trim()) errors.subject = 'Sila masukkan subjek laporan.';
  if (!values.source.trim()) errors.source = 'Sila nyatakan pautan atau sumber berita ini.';
  if (!values.message.trim()) errors.message = 'Sila terangkan berita yang anda terima.';
  return errors;
}

function checkFile(file) {
  if (!ACCEPTED.includes(file.type)) return 'Hanya fail jpg, png atau pdf diterima.';
  if (file.size > MAX_SIZE) return 'Fail melebihi 10MB. Sila pilih fail yang lebih kecil.';
  return '';
}

// Placeholder for the real submission. Swap with e.g. fetch('/api/claims', { method: 'POST', body: formData }).
function sendReport(_report) {
  return new Promise((resolve) => setTimeout(resolve, 900));
}

export default function ClaimForm() {
  const dialogRef = useRef(null);
  const pressedOnBackdrop = useRef(false);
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
      const link = e.target.closest?.(`a[href="${withBase(CLAIM_HREF)}"]`);
      if (!link) return;
      e.preventDefault();
      open();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [status]);

  // Visiting /submit-claim/ directly (shared link, new tab) opens the form straight away
  useEffect(() => {
    if (stripBase(location.pathname) === CLAIM_HREF) open();
  }, []);

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const pickFile = (picked) => {
    if (!picked) return;
    const problem = checkFile(picked);
    setFileError(problem);
    setFile(problem ? null : picked);
  };

  const removeFile = () => {
    setFile(null);
    setFileError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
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

  // One required text field; Field wires the label, aria-invalid and the error message
  const field = (name, label, props = {}) => (
    <Field label={label} required error={errors[name]} className="claim-field">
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
            <h2 id="claim-title">Lapor berita tular</h2>
            <p id="claim-desc">Hantar berita atau mesej yang meragukan supaya pasukan kami boleh menyemaknya.</p>
          </div>
          <IconButton variant="ghost" icon={X} label="Tutup borang" className="claim-close" onClick={close} />
        </header>
      )}

      {status === 'sent' ? (
        <div className="claim-done" role="status">
          <span className="claim-done-icon" aria-hidden="true">
            <Icon icon={Check} size="xl" />
          </span>
          <h3 id="claim-done-title">{DEMO ? 'Borang anda sudah lengkap.' : 'Laporan anda telah dihantar.'}</h3>
          {DEMO && (
            <p>
              Ini versi demo, jadi laporan anda tidak dihantar. Untuk membuat aduan sebenar, gunakan{' '}
              <a href="https://aduan.mcmc.gov.my/#/public/main" target="_blank" rel="noopener noreferrer">Portal Aduan MCMC</a>.
            </p>
          )}
          <Button variant="outline" onClick={close}>Tutup</Button>
        </div>
      ) : (
        <form className="claim-form-body" onSubmit={onSubmit} noValidate>
          <div className="claim-scroll">
            <div className="claim-grid">
              {field('name', 'Nama', { type: 'text', placeholder: 'Nama penuh anda', autoComplete: 'name', maxLength: 120 })}
              {field('email', 'E-mel', { type: 'email', placeholder: 'nama@contoh.com', autoComplete: 'email', inputMode: 'email', maxLength: 160 })}
              {field('subject', 'Subjek', { type: 'text', placeholder: 'Contoh: Jadual bayaran STR Fasa 4', maxLength: 160 })}
              {field('source', 'Sumber / URL', { type: 'text', icon: Link, placeholder: 'https:// atau nama kumpulan WhatsApp', maxLength: 500 })}
            </div>

            <Field
              label="Tangkapan skrin"
              group
              hint="Seret tangkapan skrin mesej atau hantaran yang tular ke sini (pilihan)."
              error={fileError}
              errorLive
              className="claim-field"
            >
              <FileDrop file={file} onFile={pickFile} onRemove={removeFile} accept=".jpg,.jpeg,.png,.pdf" formats="jpg, png, pdf · maksimum 10MB" />
            </Field>

            <Field label="Mesej" required error={errors.message} className="claim-field">
              <Textarea
                id="claim-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={update}
                placeholder="Terangkan apa yang anda terima dan mengapa anda ragu-ragu."
                maxLength={3000}
              />
            </Field>

            <details className="claim-more">
              <summary>Saluran aduan lain</summary>
              <ul>
                <li>Portal Aduan: <a href="https://aduan.mcmc.gov.my/#/public/main" target="_blank" rel="noopener noreferrer">aduan.mcmc.gov.my</a></li>
                <li>Talian Aduan: <a href="tel:1800188030">1800-188-030</a></li>
                <li>Faksimili: 03-8688 1880</li>
                <li>WhatsApp: <a href="https://wa.me/60162206262" target="_blank" rel="noopener noreferrer">016-220 6262</a></li>
                <li>E-mel: <a href="mailto:aduanskmm@mcmc.gov.my">aduanskmm@mcmc.gov.my</a></li>
              </ul>
            </details>

            <p className="claim-privacy">
              Borang ini tidak mengumpul nama atau e-mel anda secara automatik melainkan anda mengisinya sendiri. Jangan
              sekali-kali berikan kata laluan anda.
            </p>
          </div>

          <div className="claim-foot">
            <Button type="submit" className="claim-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Menghantar…' : 'Hantar laporan'}
            </Button>
          </div>
        </form>
      )}
    </dialog>
    </div>
  );
}
