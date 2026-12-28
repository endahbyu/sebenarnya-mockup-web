import { ChevronDown } from 'lucide-react';
import Icon from './Icon';

/**
 * InlineSelect: a choice without a box, for filters above a list. In a form, use Select.
 * The words are drawn as text, so the control is as wide as its value; the native select lies
 * over them unseen, at 16px so iOS does not zoom in.
 *   options: [{ value, label }]
 */
export default function InlineSelect({ options, value, className = '', ...props }) {
  return (
    <span className={`ui-inline-select ${className}`.trim()}>
      <span aria-hidden="true">{options.find((o) => o.value === value)?.label}</span>
      <Icon icon={ChevronDown} />
      <select value={value} {...props}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </span>
  );
}
