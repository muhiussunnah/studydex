// react-hot-toast, imported when a toast is first needed: importing it adds
// its own <style> to the page, which restyled the whole page during load
// (PageSpeed). <LazyToaster> (root layout) shows the toasts.
export const loadToast = () => import('react-hot-toast').then((m) => m.default);
