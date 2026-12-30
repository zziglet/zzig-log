/** 고른 값을 주소에 적어 둔다. 상세 페이지에서 뒤로 왔을 때 그대로 남는다. 기본값이면 주소에서 지운다. */
export function replaceQuery(key: string, value: string, defaultValue: string) {
  const params = new URLSearchParams(window.location.search);
  if (value === defaultValue) params.delete(key);
  else params.set(key, value);

  const query = params.toString();
  window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
}
