/** A labelled input, list or text box that reads and writes one value of a form. */
export default function Field({ label, name, form, options, area, optional, wide, max, hint, ...input }) {
  const [values, set] = form;
  const shared = { name, value: values[name] ?? "", onChange: (e) => set((v) => ({ ...v, [name]: e.target.value })), required: !optional, maxLength: max, ...input };
  return (
    <label className={wide || area ? "gh-wide" : undefined}>
      <span>{label} {optional ? <em>(optional)</em> : <b aria-hidden>*</b>}</span>
      {options ? (
        <select {...shared}>
          <option value="">{hint}</option>
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      ) : area ? (
        <>
          <textarea rows={4} {...shared} />
          {max && <small>{(values[name] ?? "").length}/{max}</small>}
        </>
      ) : (
        <input {...shared} />
      )}
    </label>
  );
}
