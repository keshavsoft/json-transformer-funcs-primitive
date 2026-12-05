import MonacoEditor from './monaco/MonacoEditor.js';
import addListeners from './addListeners/index.js';

const specEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(
        { tagName: 'label', textContent: "KeshavSoft" },
        null, 4)
});

const start = async () => {
    try {
        addListeners();
        await Promise.all([
            specEditor.initialize()
        ]);
    } catch (error) {
        console.error(error);
    };
};

start();
