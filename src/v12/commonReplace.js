const startFunc = (inStringTemplate, inElement, showLog) => {
    if (showLog) console.log("inStringTemplate, inElement : ", inStringTemplate, inElement);

    const hasRowData = inElement !== null && typeof inElement === "object" && "rowData" in inElement;

    if (inStringTemplate === "${agg:count}" && hasRowData) {
        return Array.isArray(inElement.rowData) ? inElement.rowData.length : undefined;
    }

    if (inStringTemplate === "${rowValue}") {
        if (hasRowData) return inElement.rowData;
        if (typeof inElement === "string") return inElement;
    }

    return inStringTemplate.replace(/\$\{(\w+)\}/g, (match, key) => {
        return inElement[key] !== undefined ? inElement[key] : match;
    });
};

export default startFunc;