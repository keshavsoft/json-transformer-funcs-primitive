import meta from "./meta.js";

const registerGlobal = (definition) => {
    if (typeof globalThis === "undefined" || !definition) return;

    globalThis.ks ??= {};
    globalThis.ks.transformer ??= {};
    globalThis.ks.transformer.funcs ??= {};

    globalThis.ks.transformer.funcs.primitive = {
        meta,
        applyTemplate: definition
    };
};

export { registerGlobal, meta };
export default registerGlobal;