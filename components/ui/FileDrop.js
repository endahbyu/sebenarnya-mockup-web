'use client';

import { useEffect, useRef, useState } from 'react';
import { CloudUpload } from 'lucide-react';
import Button from './Button';
import Icon from './Icon';
import { useLang } from '@/lib/useLang';

const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

/**
 * FileDrop — one file, picked with a button or dropped on the row; once chosen the row shows it
 * (image preview or PDF tile · name · size · remove). Same as FileDrop in the Figma UI Library. Checking type and size stays with the caller (`onFile`).
 *
 *   <Field label="Tangkapan skrin" group optional error={err} errorLive>
 *     <FileDrop file={file} onFile={pick} onRemove={remove} accept=".jpg,.png,.pdf" formats="jpg, png, pdf · maks. 10MB" />
 *   </Field>
 *
 * Inside a `group` Field the hidden input takes the field's label and hint.
 */
export default function FileDrop({
  file,
  onFile,
  onRemove,
  accept,
  formats,
  icon = CloudUpload,
  className = '',
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
  id,
}) {
  const { t } = useLang();
  const inputRef = useRef(null);
  const removeRef = useRef(null);
  const hadFile = useRef(Boolean(file));
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    if (!file?.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => {
      URL.revokeObjectURL(url);
      setPreview('');
    };
  }, [file]);

  // Picking and removing swap the row's button: keep the keyboard focus on the new one
  useEffect(() => {
    if (hadFile.current === Boolean(file)) return;
    hadFile.current = Boolean(file);
    (file ? removeRef : inputRef).current?.focus();
  }, [file]);

  const remove = () => {
    if (inputRef.current) inputRef.current.value = '';
    onRemove?.();
  };

  if (file) {
    return (
      <div className={`ui-file ${className}`.trim()}>
        <span className="ui-file__type" aria-hidden="true">
          {file.type === 'application/pdf' ? 'PDF' : preview && <img src={preview} alt="" />}
        </span>
        <div className="ui-file__meta">
          <strong>{file.name}</strong>
          <span>{formatSize(file.size)}</span>
        </div>
        <Button ref={removeRef} variant="outline" size="sm" onClick={remove} aria-label={t(`Buang fail ${file.name}`, `Remove file ${file.name}`)}>
          {t('Buang', 'Remove')}
        </Button>
      </div>
    );
  }

  return (
    <div
      className={`ui-file-drop${dragging ? ' is-dragging' : ''} ${className}`.trim()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        onFile?.(e.dataTransfer.files?.[0]);
      }}
    >
      <Icon icon={icon} size="lg" />
      <span className="ui-file-drop__formats">{formats}</span>
      <label className="ui-btn ui-btn--outline ui-btn--sm ui-file-drop__pick">
        {t('Pilih fail', 'Choose file')}
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          onChange={(e) => onFile?.(e.target.files?.[0])}
        />
      </label>
    </div>
  );
}
