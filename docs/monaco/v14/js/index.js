import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';

const templateEditor = new MonacoEditor({
    elementId: 'templateEditorId',
    language: 'json',
    value: JSON.stringify(
        { tagName: 'label', textContent: "${name}" },
        null, 4)
});

const dataEditor = new MonacoEditor({
    elementId: 'dataEditorId',
    language: 'json',
    value: JSON.stringify(
        { name: "KeshavSoft" },
        null, 4)
});

const specEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(
        { name: "show the result here" },
        null, 4)
});

const style4Editor = new MonacoEditor({
    elementId: 'style4EditorId',
    language: 'json',
    theme: 'vs-dark',
    value: JSON.stringify(
        { style: "style4.css", frame: "dark slate IDE" },
        null, 4)
});

const style5Editor = new MonacoEditor({
    elementId: 'style5EditorId',
    language: 'json',
    value: JSON.stringify(
        { style: "style5.css", accent: "left ribbon + footer" },
        null, 4)
});

const style6Editor = new MonacoEditor({
    elementId: 'style6EditorId',
    language: 'json',
    value: JSON.stringify(
        { style: "style6.css", frame: "borderless rounded inset" },
        null, 4)
});

const start = async () => {
    try {
        addListeners({ templateEditor, dataEditor, specEditor });
        await Promise.all([
            templateEditor.initialize(),
            dataEditor.initialize(),
            specEditor.initialize(),
            style4Editor.initialize(),
            style5Editor.initialize(),
            style6Editor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
