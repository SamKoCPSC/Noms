// A visit qualifies after three uninterrupted seconds in a visible document.
export async function qualifyRecipeView(signal, anonymous) {
    const visible = await new Promise(resolve => {
        let timer;
        const finish = value => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", schedule);
            signal.removeEventListener("abort", cancel);
            resolve(value);
        };
        const cancel = () => finish(false);
        const schedule = () => {
            clearTimeout(timer);
            if (!document.hidden) timer = setTimeout(() => finish(!document.hidden), 3000);
        };
        if (signal.aborted) return cancel();
        signal.addEventListener("abort", cancel, { once: true });
        document.addEventListener("visibilitychange", schedule);
        schedule();
    });
    if (!visible || signal.aborted) return false;
    if (!anonymous) return true;
    // Use the same browser ID when two tabs open for the first time together.
    const ensureCookie = () => {
        if (signal.aborted || document.hidden) return false;
        const read = () => document.cookie.match(/(?:^|;\s*)noms_viewer=([^;]+)/)?.[1];
        const visitor = read() || crypto.randomUUID();
        const secure = location.protocol === "https:" ? "; Secure" : "";
        document.cookie = `noms_viewer=${visitor}; Path=/; SameSite=Lax; Max-Age=1800${secure}`;
        return read() === visitor;
    };
    return navigator.locks
        ? await navigator.locks.request("noms-viewer-cookie", ensureCookie)
        : ensureCookie();
}
