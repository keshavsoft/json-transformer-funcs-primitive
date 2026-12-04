import forAttributes from "./forAttributes/index.js";
import forChildren from "./forChildren/index.js";
import forTextContent from "./forTextContent.js";
import commonReplace from "./commonReplace.js";
import guardFunc from "./guard/index.js";
import registerGlobal from "./registerGlobal/index.js";
import sanitize from "./sanitize.js";

const startFunc = (inElement, inTemplate, showLog) => {
    const localElement = inElement;
    const localTemplate = inTemplate;

    if (showLog) console.log("localElement, localTemplate : ", localElement, localTemplate);

    guardFunc(localElement, localTemplate, showLog);

    const localClonedTemplate = structuredClone(localTemplate);

    if (typeof localClonedTemplate === "string") return commonReplace(localClonedTemplate, localElement);
    if (localClonedTemplate === null || typeof localClonedTemplate !== "object") return localClonedTemplate;

    if ("textContent" in localClonedTemplate) localClonedTemplate.textContent = forTextContent(localClonedTemplate?.textContent, localElement, showLog);

    if ("attributes" in localClonedTemplate) {
        localClonedTemplate.attributes = forAttributes(localClonedTemplate?.attributes, localElement);
    };

    if ("children" in localClonedTemplate) {
        localClonedTemplate.children = forChildren(localClonedTemplate?.children, localElement);
    };

    return localClonedTemplate;
};

const withSanitize = (inElement, inTemplate, showLog) => {
    const localElement = inElement;
    const localTemplate = inTemplate;

    const withOutSanitize = startFunc(localElement, localTemplate, showLog);

    return sanitize(withOutSanitize);
};

registerGlobal(startFunc);

export default startFunc;
export { startFunc, withSanitize };