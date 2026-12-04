const TEMPLATE_TOKEN_REGEX = /\$\{[^}]+\}/;

const sanitize = (inValue) => {
    if (typeof inValue === "string") {
        return TEMPLATE_TOKEN_REGEX.test(inValue) ? undefined : inValue;
    };

    if (Array.isArray(inValue)) {
        return inValue
            .map(item => sanitize(item))
            .filter(item => item !== undefined);
    };

    if (inValue !== null && typeof inValue === "object") {
        const result = {};

        for (const [key, value] of Object.entries(inValue)) {
            const sanitizedValue = sanitize(value);

            if (sanitizedValue !== undefined) {
                result[key] = sanitizedValue;
            };
        };

        return result;
    };

    return inValue;
};

export default sanitize;
