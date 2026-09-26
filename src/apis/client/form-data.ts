type FormValue =
  string | number | boolean | Blob | null | undefined | FormValue[] | { [key: string]: FormValue };

/**
 * The multipart body for a request that uploads files, encoded the way the API reads it:
 *
 *   { name: 'Ada', active: true, tags: ['a', 'b'], stops: [{ lat: 1 }], photo: file, note: null }
 *   → name=Ada  active=1  tags[0]=a  tags[1]=b  stops[0][lat]=1  photo=<file>  note=
 *
 * - `undefined` is left out; `null` is sent as '' (the API reads an empty field as null).
 * - Booleans become '1' / '0' (the Laravel-era `boolean` rule refuses 'true' / 'false').
 *
 * Only use it when the request carries a file. Everything else goes as JSON, which the API accepts on
 * every route. Axios sets the multipart Content-Type (with its boundary) itself.
 */
export function toFormData(values: Record<string, FormValue>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) append(formData, key, value);
  return formData;
}

function append(formData: FormData, key: string, value: FormValue): void {
  if (value === undefined) return;

  if (value === null) {
    formData.append(key, '');
  } else if (value instanceof Blob) {
    formData.append(key, value);
  } else if (typeof value === 'boolean') {
    formData.append(key, value ? '1' : '0');
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => append(formData, `${key}[${index}]`, item));
  } else if (typeof value === 'object') {
    for (const [child, item] of Object.entries(value)) append(formData, `${key}[${child}]`, item);
  } else {
    formData.append(key, String(value));
  }
}
