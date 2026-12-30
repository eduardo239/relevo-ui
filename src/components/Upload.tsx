"use client";
import { forwardRef, useEffect, useId, useRef, useState, type InputHTMLAttributes } from "react";
import { CloseIcon, FileIcon, UploadIcon } from "../icons.js";
import { cx, mergeRefs, useIsoLayoutEffect } from "../utils.js";
import { IconButton } from "./Button.js";
import { buttonClass } from "./buttonClass.js";
import { Dialog } from "./Dialog.js";
import { useField } from "./Field.js";
import { useRelevo } from "./Provider.js";

export interface UploadRejection {
  file: File;
  /** Tipo não permitido, tamanho excedido ou limite de arquivos atingido. */
  reason: "type" | "size" | "count";
}

export interface UploadProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange" | "children" | "size"> {
  /** Arquivos selecionados, no modo controlado. */
  value?: readonly File[];
  /** Lista completa depois de escolher, soltar ou remover arquivos. */
  onValueChange?: (files: File[]) => void;
  /** Arquivos recusados na última tentativa, com o motivo de cada recusa. */
  onReject?: (rejected: UploadRejection[]) => void;
  /** Extensões ou tipos MIME separados por vírgula, como `.pdf,image/*`. */
  accept?: string;
  /** Acumula os arquivos de várias seleções. Sem essa opção, uma nova escolha substitui a anterior. */
  multiple?: boolean;
  /** Quantidade máxima de arquivos com `multiple`. */
  maxFiles?: number;
  /** Tamanho máximo de cada arquivo em bytes. */
  maxSize?: number;
  /** Mostra miniaturas de imagens e permite ampliá-las. @default true */
  preview?: boolean;
  /** Marca o campo como inválido. Dentro de `Field`, vem do `error`. */
  invalid?: boolean;
}

function accepts(file: File, rules: string[]) {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return !rules.length || rules.some((rule) => {
    if (rule.startsWith(".")) return name.endsWith(rule);
    return rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule;
  });
}

function fileSize(bytes: number, locale: string) {
  const units = ["B", "KB", "MB", "GB", "TB"];
  let i = 0;
  while (bytes >= 1024 && i < units.length - 1) {
    bytes /= 1024;
    i++;
  }
  return `${bytes.toLocaleString(locale, { maximumFractionDigits: 1 })} ${units[i]}`;
}

// Mantém a validação nativa e o FormData em sincronia após soltar, acumular ou remover.
function syncInput(input: HTMLInputElement, files: readonly File[]) {
  if (input.files?.length === files.length && files.every((file, i) => input.files![i] === file)) return;
  if (!files.length || typeof DataTransfer === "undefined") {
    input.value = "";
    return;
  }
  const transfer = new DataTransfer();
  for (const file of files) transfer.items.add(file);
  input.files = transfer.files;
}

function ImagePreview({ file, disabled }: { file: File; disabled?: boolean }) {
  const { labels } = useRelevo();
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof URL.createObjectURL !== "function") return;
    const url = URL.createObjectURL(file);
    setImage({ file, url });
    return () => URL.revokeObjectURL(url);
  }, [file]);

  if (!image || image.file !== file) return <span className="rv-upload__thumb"><FileIcon /></span>;
  return (
    <>
      <button type="button" className="rv-upload__thumb" disabled={disabled} aria-haspopup="dialog"
        aria-label={`${labels.previewFile} ${file.name}`} onClick={() => setOpen(true)}>
        <img src={image.url} alt="" width={54} height={54} onError={() => setImage(null)} />
      </button>
      <Dialog open={open} size="lg" title={file.name} className="rv-upload__dialog" onClose={() => setOpen(false)}>
        {open && <img src={image.url} alt={file.name} style={{ maxWidth: "100%", maxHeight: "70dvh" }} />}
      </Dialog>
    </>
  );
}

/** Selecione ou solte arquivos, confira as imagens e remova itens antes de enviar o formulário. */
export const Upload = /* @__PURE__ */ forwardRef<HTMLInputElement, UploadProps>(function Upload(
  { value, onValueChange, onReject, accept, multiple = false, maxFiles, maxSize, preview = true, invalid, className, style, ...rest },
  ref,
) {
  const { labels, locale } = useRelevo();
  const f = useField({ ...rest, invalid });
  const input = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState<File[]>([]);
  const files = value ?? inner;
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState<{ name: string; reason: UploadRejection["reason"] }[]>([]);
  const errorId = useId();
  const hintId = useId();
  const limit = multiple ? (maxFiles ?? Infinity) : 1;
  const choose = multiple ? labels.chooseFiles : labels.chooseFile;
  const size = maxSize !== undefined ? fileSize(maxSize, locale) : undefined;
  const rules = accept?.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  const formats = rules.map((rule) => rule.startsWith(".") ? rule.slice(1).toUpperCase()
    : /^image\/\w+$/.test(rule) ? rule.slice(6).toUpperCase() : rule);
  const hints = [[...new Set(formats)].join(", "), size && `${labels.maxFileSize} ${size}`, multiple && maxFiles !== undefined && `${labels.maxFiles} ${maxFiles}`].filter(Boolean);
  const errors = { type: labels.fileTypeError, size: `${labels.maxFileSize} ${size}`, count: `${labels.maxFiles} ${limit}` };

  useIsoLayoutEffect(() => {
    if (input.current) syncInput(input.current, files);
  }, [files]);
  useEffect(() => {
    const el = input.current;
    const form = el?.form;
    if (!el || !form) return;
    const reset = (event: Event) => queueMicrotask(() => {
      if (event.defaultPrevented || input.current !== el) return;
      setRejected([]);
      setInner([]);
      if (value) syncInput(el, value);
    });
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [value, rest.form]);

  const update = (next: File[]) => {
    if (value === undefined) setInner(next);
    if (input.current) syncInput(input.current, value ?? next);
    onValueChange?.(next);
  };
  const add = (incoming: FileList | null) => {
    if (f.disabled || !incoming?.length) return;
    const next = multiple ? [...files] : [];
    const refused: UploadRejection[] = [];
    for (const file of Array.from(incoming)) {
      if (!accepts(file, rules)) refused.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize) refused.push({ file, reason: "size" });
      else if (next.length >= limit) refused.push({ file, reason: "count" });
      else next.push(file);
    }
    setRejected(refused.map(({ file, reason }) => ({ name: file.name, reason })));
    if (next.length > (multiple ? files.length : 0)) update(next);
    else if (input.current) syncInput(input.current, files);
    if (refused.length) onReject?.(refused);
  };

  return (
    <div className={cx("rv-upload", f.disabled && "is-disabled", f.invalid && "is-invalid", className)} style={style}>
      <label htmlFor={f.id} className={cx("rv-upload__zone", dragging && !f.disabled && "is-dragging")}
        onDragOver={(e) => {
          if (!e.dataTransfer.types?.includes("Files") && !e.dataTransfer.files?.length) return;
          e.preventDefault();
          e.dataTransfer.dropEffect = f.disabled ? "none" : "copy";
          setDragging(!f.disabled);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}>
        <input {...rest} ref={mergeRefs(ref, input)} id={f.id} className="rv-sr" type="file" accept={accept} multiple={multiple}
          disabled={f.disabled} required={f.required} aria-invalid={f.invalid || undefined}
          aria-labelledby={rest["aria-labelledby"] ?? f.labelId}
          aria-label={rest["aria-label"] ?? (f.labelId || rest["aria-labelledby"] ? undefined : choose)}
          aria-describedby={cx(f.describedBy, hints.length > 0 && hintId, rejected.length > 0 && errorId) || undefined}
          onChange={(e) => add(e.currentTarget.files)} />
        <span className="rv-upload__icon"><UploadIcon /></span>
        <strong>{labels.dropFiles}</strong>
        {hints.length > 0 && <span className="rv-upload__hint" id={hintId}>{hints.join(" · ")}</span>}
        <span aria-hidden="true" className={buttonClass({ size: "sm" })}>{choose}</span>
      </label>
      {rejected.length > 0 && (
        <div role="alert" id={errorId} className="rv-upload__errors">
          {rejected.map(({ name, reason }, i) => <div key={i}><bdi>{name}</bdi> — {errors[reason]}</div>)}
        </div>
      )}
      <span className="rv-sr" role="status" aria-atomic="true">{files.length ? files.map((file) => file.name).join(", ") : ""}</span>
      {files.length > 0 && (
        <ul className="rv-upload__list">
          {files.map((file, i) => (
            <li key={`${i}-${file.name}`} className="rv-upload__file">
              {preview && /^image\/(png|apng|jpeg|gif|webp|avif|bmp)$/i.test(file.type)
                ? <ImagePreview file={file} disabled={f.disabled} />
                : <span className="rv-upload__thumb"><FileIcon /></span>}
              <div className="rv-upload__info">
                <bdi title={file.name}>{file.name}</bdi>
                <span>{fileSize(file.size, locale)}</span>
              </div>
              <IconButton size="sm" variant="ghost" aria-label={`${labels.remove} ${file.name}`} disabled={f.disabled}
                onClick={() => {
                  setRejected([]);
                  update(files.filter((_, j) => j !== i));
                  input.current?.focus();
                }}><CloseIcon /></IconButton>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});
