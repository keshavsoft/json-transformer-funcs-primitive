// src/v12/forAttributes/index.js
var e = (e) => typeof e == "object" && !!e && !Array.isArray(e), t = (t, n) => {
	if (!e(t)) return;
	let r = {};
	for (let [e, i] of Object.entries(t)) r[e] = u(n, i);
	return r;
}, n = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => u(t, e));
}, r = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, i = (e, t, n) => r(e, t, n), a = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, o = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, s = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: o,
		applyTemplate: e
	});
}, c = /\$\{[^}]+\}/, l = (e) => {
	if (typeof e == "string") return c.test(e) ? void 0 : e;
	if (Array.isArray(e)) return e.map((e) => l(e)).filter((e) => e !== void 0);
	if (typeof e == "object" && e) {
		let t = {};
		for (let [n, r] of Object.entries(e)) {
			let e = l(r);
			e !== void 0 && (t[n] = e);
		}
		return t;
	}
	return e;
}, u = (e, o, s) => {
	let c = e, l = o;
	s && console.log("localElement, localTemplate : ", c, l), a(c, l, s);
	let u = structuredClone(l);
	return typeof u == "string" ? r(u, c) : (typeof u != "object" || !u || ("textContent" in u && (u.textContent = i(u?.textContent, c, s)), "attributes" in u && (u.attributes = t(u?.attributes, c)), "children" in u && (u.children = n(u?.children, c))), u);
}, d = (e, t, n) => l(u(e, t, n));
s(u);
export { u as default, u as startFunc, d as withSanitize };
