/**
 * Like React.lazy, but a page that has already arrived renders straight away.
 * React.lazy always shows the fallback once, which left the transition waiting.
 */
export function lazyPage(load) {
  let Loaded = null;
  let failed = null;
  let pending = null;
  const fetchPage = () => {
    pending ??= load().then(
      (module) => {
        Loaded = module.default;
      },
      (error) => {
        failed = error;
      },
    );
    return pending;
  };
  function Page(props) {
    if (failed) throw failed;
    if (!Loaded) throw fetchPage(); // Suspense shows its fallback until this settles
    return <Loaded {...props} />;
  }
  Page.load = fetchPage;
  return Page;
}
