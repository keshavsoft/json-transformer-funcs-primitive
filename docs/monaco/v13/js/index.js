import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';

const templateEditor = new MonacoEditor({
    elementId: 'templateEditorId',
    language: 'json',
    value: JSON.stringify(
        { tagName: 'label', textContent: "KeshavSoft" },
        null, 4)
});

const start = async () => {
    try {
        addListeners();
        await Promise.all([
            templateEditor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
