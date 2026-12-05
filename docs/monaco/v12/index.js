import MonacoEditor from './monaco/MonacoEditor.js';

const specEditor = new MonacoEditor({
    elementId: 'specEditorId',
    language: 'json',
    value: JSON.stringify(
        { tagName: 'label', textContent: "KeshavSoft" },
        null, 4)
});

const start = async () => {
    try {
        await Promise.all([
            specEditor.initialize()
        ]);

        status.textContent = 'Both Monaco editors are ready.';
    } catch (error) {
        console.error(error);
    }
};

start();
